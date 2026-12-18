function getSupabaseEnv() {
  const url = String(process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || "")
    .trim()
    .replace(/\/$/, "");
  const anonKey = String(
    process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || ""
  ).trim();
  return { url, anonKey };
}

/**
 * Vérifie le JWT Supabase envoyé dans `Authorization: Bearer <access_token>`
 * puis lit la ligne `public.profiles` de cet utilisateur (avec son propre JWT,
 * sans nécessiter SUPABASE_SERVICE_ROLE_KEY).
 */
export async function verifySupabaseRequestUser(req) {
  const authHeader = req.headers?.authorization || req.headers?.Authorization || "";
  const token = String(authHeader).startsWith("Bearer ")
    ? String(authHeader).slice(7).trim()
    : "";

  if (!token) {
    return { authenticated: false, user: null, error: "Connectez-vous pour accéder au Tuteur IA." };
  }

  const { url, anonKey } = getSupabaseEnv();
  if (!url || !anonKey) {
    return {
      authenticated: false,
      user: null,
      error: "Configuration Supabase manquante côté serveur.",
    };
  }

  try {
    // 1. Valider le JWT auprès de Supabase Auth
    const userRes = await fetch(`${url}/auth/v1/user`, {
      method: "GET",
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${token}`,
      },
    });

    if (!userRes.ok) {
      return {
        authenticated: false,
        user: null,
        error: "Session expirée. Veuillez vous reconnecter.",
      };
    }

    const authUser = await userRes.json();
    if (!authUser?.id) {
      return { authenticated: false, user: null, error: "Utilisateur invalide." };
    }

    // 2. Lire le profil (role + status + trial_expires_at) avec le JWT de l'utilisateur (respecte RLS)
    let profRes = await fetch(
      `${url}/rest/v1/profiles?id=eq.${encodeURIComponent(authUser.id)}&select=id,full_name,email,role,status,trial_expires_at`,
      {
        method: "GET",
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      }
    );

    if (!profRes.ok) {
      profRes = await fetch(
        `${url}/rest/v1/profiles?id=eq.${encodeURIComponent(authUser.id)}&select=id,full_name,email,role,status`,
        {
          method: "GET",
          headers: {
            apikey: anonKey,
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );
    }

    let profile = null;
    if (profRes.ok) {
      const rows = await profRes.json();
      if (Array.isArray(rows) && rows.length > 0) profile = rows[0];
    }

    const role = profile?.role || "student";
    const trialExpiresAt = profile?.trial_expires_at || null;
    const isStaff = role === "teacher" || role === "admin";
    const trialExpired =
      !isStaff &&
      Boolean(trialExpiresAt) &&
      new Date(trialExpiresAt).getTime() <= Date.now();
    const status = trialExpired && profile?.status === "approved" ? "revoked" : (profile?.status || "pending");
    const canUseAi = isStaff || (status === "approved" && !trialExpired);

    return {
      authenticated: true,
      canUseAi,
      isStaff,
      user: {
        id: authUser.id,
        email: profile?.email || authUser.email || "",
        name:
          profile?.full_name ||
          authUser.user_metadata?.full_name ||
          (authUser.email ? authUser.email.split("@")[0] : "Étudiant"),
        role,
        status,
      },
      error: canUseAi
        ? null
        : status === "revoked"
        ? "Votre accès à la plateforme a été suspendu. Contactez Pr. Anass Khadir."
        : "Votre compte est en attente de validation par Pr. Anass Khadir. Le Tuteur IA sera débloqué dès l'activation.",
    };
  } catch (err) {
    console.error("[verifySupabaseRequestUser] error:", err);
    return {
      authenticated: false,
      user: null,
      error: "Impossible de vérifier votre session pour le moment.",
    };
  }
}

// ── Limitation de débit & quota journalier (mémoire bornée par instance) ──
const rateBuckets = new Map();
const dailyUsage = new Map();

export function checkRateLimit(key, maxRequests = 12, windowMs = 60_000) {
  const now = Date.now();
  if (rateBuckets.size > 1500) {
    for (const [k, v] of rateBuckets) {
      if (now > v.resetAt) rateBuckets.delete(k);
    }
  }
  const existing = rateBuckets.get(key);
  if (!existing || now > existing.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }
  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function getDailyLimit() {
  const parsed = Number(process.env.AI_STUDENT_DAILY_LIMIT || 25);
  return Number.isFinite(parsed) && parsed > 0 ? Math.min(200, Math.floor(parsed)) : 25;
}

function todayKey(userId) {
  const day = new Date().toISOString().slice(0, 10);
  return `${userId}:${day}`;
}

export function getRemainingDailyQuota(userId, isStaff) {
  const limit = getDailyLimit();
  if (isStaff) return { limit, used: 0, remaining: limit, unlimited: true };
  const used = dailyUsage.get(todayKey(userId)) || 0;
  return { limit, used, remaining: Math.max(0, limit - used), unlimited: false };
}

export function consumeDailyQuota(userId, isStaff) {
  const limit = getDailyLimit();
  if (isStaff) return { allowed: true, limit, used: 0, remaining: limit, unlimited: true };

  if (dailyUsage.size > 3000) {
    const today = new Date().toISOString().slice(0, 10);
    for (const k of dailyUsage.keys()) {
      if (!k.endsWith(`:${today}`)) dailyUsage.delete(k);
    }
  }

  const key = todayKey(userId);
  const used = dailyUsage.get(key) || 0;
  if (used >= limit) {
    return { allowed: false, limit, used, remaining: 0, unlimited: false };
  }
  const next = used + 1;
  dailyUsage.set(key, next);
  return { allowed: true, limit, used: next, remaining: Math.max(0, limit - next), unlimited: false };
}
