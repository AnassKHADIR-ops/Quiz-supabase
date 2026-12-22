import { supabase } from "../lib/supabase.js";

async function getAccessToken() {
  try {
    const { data } = await supabase.auth.getSession();
    return data?.session?.access_token || "";
  } catch {
    return "";
  }
}

/**
 * Envoie une notification Telegram (inscription, redemande, reset mot de passe, question élève).
 * Ne lève jamais d'exception côté UX étudiant : retourne toujours un objet de statut.
 */
export async function triggerTelegramEvent(type, details = {}, { timeoutMs = 6500 } = {}) {
  try {
    const token = await getAccessToken();
    const headers = { "Content-Type": "application/json" };
    if (token) headers.Authorization = `Bearer ${token}`;

    const fetchPromise = fetch("/api/telegram/notify", {
      method: "POST",
      headers,
      body: JSON.stringify({ type, ...details }),
    }).then(async (res) => {
      const data = await res.json().catch(() => ({}));
      return { httpOk: res.ok, status: res.status, ...data };
    });

    const timeoutPromise = new Promise((resolve) =>
      setTimeout(() => resolve({ ok: false, sent: false, timeout: true, error: "Délai Telegram dépassé." }), timeoutMs)
    );

    return await Promise.race([fetchPromise, timeoutPromise]);
  } catch (err) {
    return { ok: false, sent: false, error: err?.message || "Erreur réseau Telegram." };
  }
}

/**
 * Vérifie en direct la configuration et la validité du bot Telegram (Professeur uniquement).
 */
export async function fetchTelegramDiagnostics({ verify = true } = {}) {
  const token = await getAccessToken();
  if (!token) return { ok: false, configured: false, error: "Session expirée." };
  const qs = verify ? "?verify=1" : "";
  const res = await fetch(`/api/telegram/notify${qs}`, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  return res.json().catch(() => ({ ok: false, configured: false, error: "Réponse invalide du serveur." }));
}

/**
 * Récupère le statut global des canaux (Email Resend, WhatsApp Cloud API, Cron J+1).
 */
export async function fetchNotificationChannelsStatus() {
  const token = await getAccessToken();
  if (!token) return { ok: false, error: "Session expirée." };
  const res = await fetch("/api/notifications/account-status", {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  return res.json().catch(() => ({ ok: false, error: "Réponse invalide du serveur." }));
}

/**
 * Notifie un étudiant par Email + WhatsApp lors de la validation de son compte ou d'un essai.
 */
export async function notifyStudentAccountStatus({
  userId,
  fullName,
  email,
  phone,
  event, // "approved" | "trial"
  trialDays,
  trialExpiresAt,
}) {
  const token = await getAccessToken();
  if (!token) {
    return { ok: false, email: { sent: false, error: "Session expirée." }, whatsapp: { sent: false, error: "Session expirée." } };
  }
  try {
    const res = await fetch("/api/notifications/account-status", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        userId,
        fullName,
        email,
        phone,
        event,
        trialDays,
        trialExpiresAt,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        email: { sent: false, error: data?.error || `HTTP ${res.status}` },
        whatsapp: { sent: false, error: data?.error || `HTTP ${res.status}` },
      };
    }
    return data;
  } catch (err) {
    return {
      ok: false,
      email: { sent: false, error: err?.message || "Erreur réseau." },
      whatsapp: { sent: false, error: err?.message || "Erreur réseau." },
    };
  }
}

/**
 * Liste les étudiants inscrits depuis >= 24h qui n'ont pas encore reçu l'email J+1.
 */
export async function fetchPendingJ1Followups() {
  const token = await getAccessToken();
  if (!token) throw new Error("Session expirée.");
  const res = await fetch("/api/notifications/followup-j1?mode=list", {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok) {
    throw new Error(data?.error || "Impossible de charger la file des emails J+1.");
  }
  return data;
}

/**
 * Déclenche manuellement l'envoi des emails J+1 en attente.
 */
export async function runJ1FollowupCampaign() {
  const token = await getAccessToken();
  if (!token) throw new Error("Session expirée.");
  const res = await fetch("/api/notifications/followup-j1", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok) {
    throw new Error(data?.error || "Erreur lors de l'envoi des emails J+1.");
  }
  return data;
}

/**
 * Envoie sur Telegram 1 bouton WhatsApp individuel par étudiant ayant déjà reçu l'email J+1 (dernières 48h),
 * sans ré-envoyer aucun email.
 */
export async function sendRecentJ1WhatsAppButtonsToTelegram() {
  const token = await getAccessToken();
  if (!token) throw new Error("Session expirée.");
  const res = await fetch("/api/notifications/followup-j1?mode=whatsapp-digest", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok) {
    throw new Error(data?.error || "Impossible d'envoyer les boutons WhatsApp sur Telegram.");
  }
  return data;
}

/**
 * Récupère les derniers journaux de notifications (table public.notification_logs).
 */
export async function fetchRecentNotificationLogs(limit = 30) {
  try {
    const { data, error } = await supabase
      .from("notification_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error) {
      if (error.code === "42P01" || String(error.message || "").includes("notification_logs")) {
        return { items: [], missingTable: true };
      }
      return { items: [], error: error.message };
    }
    return { items: Array.isArray(data) ? data : [], missingTable: false };
  } catch {
    return { items: [], missingTable: false };
  }
}
