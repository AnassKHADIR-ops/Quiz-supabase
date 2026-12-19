import { generateAiReply, getAiProviderStatus } from "../_lib/aiRouter.js";
import { buildSystemPrompt, recommendResources } from "../_lib/aiKnowledge.js";
import {
  checkRateLimit,
  consumeDailyQuota,
  getRemainingDailyQuota,
  verifySupabaseRequestUser,
} from "../_lib/supabaseAuth.js";

const ALLOWED_IMAGE_MIMES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_IMAGE_BASE64_LEN = 4_200_000; // ~3 Mo binaire

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 6_000_000) req.destroy();
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
    req.on("error", () => resolve({}));
  });
}

export default async function handler(req, res) {
  const providers = getAiProviderStatus();

  if (req.method === "GET") {
    const auth = await verifySupabaseRequestUser(req);
    const quota = auth.authenticated && auth.user
      ? getRemainingDailyQuota(auth.user.id, auth.isStaff)
      : { limit: 40, used: 0, remaining: 0, unlimited: false };

    return sendJson(res, 200, {
      ok: true,
      authenticated: auth.authenticated,
      canUseAi: Boolean(auth.canUseAi),
      isStaff: Boolean(auth.isStaff),
      user: auth.user,
      accessMessage: auth.error,
      providers,
      quota,
    });
  }

  if (req.method !== "POST") {
    return sendJson(res, 405, { ok: false, error: "Méthode non autorisée." });
  }

  const auth = await verifySupabaseRequestUser(req);
  if (!auth.authenticated || !auth.user) {
    return sendJson(res, 401, {
      ok: false,
      error: auth.error || "Connexion requise pour utiliser le Tuteur IA.",
    });
  }

  if (!auth.canUseAi) {
    return sendJson(res, 403, {
      ok: false,
      error: auth.error || "Accès réservé aux étudiants validés.",
    });
  }

  if (!providers.anyConfigured) {
    return sendJson(res, 503, {
      ok: false,
      error:
        "Aucun fournisseur IA configuré côté serveur (définissez GEMINI_API_KEY, GROQ_API_KEY ou OPENROUTER_API_KEY dans Vercel).",
    });
  }

  const rate = checkRateLimit(`ai:${auth.user.id}`, auth.isStaff ? 40 : 12, 60_000);
  if (!rate.allowed) {
    return sendJson(res, 429, {
      ok: false,
      error: `Trop de requêtes rapides. Patiente ${rate.retryAfterSec} secondes avant la prochaine question.`,
    });
  }

  const body = await readBody(req);
  const rawMessage = typeof body?.message === "string" ? body.message.trim() : "";
  const currentPath = typeof body?.currentPath === "string" ? body.currentPath.slice(0, 160) : "/";
  const branchHint = typeof body?.branchHint === "string" ? body.branchHint.slice(0, 80) : "";

  let image = undefined;
  if (body?.image && typeof body.image === "object") {
    const mimeType = String(body.image.mimeType || "").trim();
    const base64 = String(body.image.base64 || "").trim();
    if (ALLOWED_IMAGE_MIMES.has(mimeType) && base64.length > 0 && base64.length <= MAX_IMAGE_BASE64_LEN) {
      image = { mimeType, base64 };
    } else if (base64.length > MAX_IMAGE_BASE64_LEN) {
      return sendJson(res, 413, {
        ok: false,
        error: "L'image est trop lourde (max ~3 Mo). Compresse ou recadre la photo avant l'envoi.",
      });
    }
  }

  if (!rawMessage && !image) {
    return sendJson(res, 400, {
      ok: false,
      error: "Écris une question ou joins une photo d'exercice.",
    });
  }

  const userMessage = (
    rawMessage ||
    "Analyse cette photo d'exercice / brouillon et explique-moi la méthode étape par étape."
  ).slice(0, 3500);

  const history = Array.isArray(body?.history)
    ? body.history
        .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.text === "string")
        .slice(-8)
        .map((m) => ({ role: m.role, text: m.text.slice(0, 1600) }))
    : [];

  const quota = consumeDailyQuota(auth.user.id, auth.isStaff);
  if (!quota.allowed) {
    return sendJson(res, 429, {
      ok: false,
      error: `Tu as atteint ton quota journalier de ${quota.limit} questions IA aujourd'hui. Reviens demain ou contacte Pr. Anass Khadir !`,
      quota,
    });
  }

  try {
    const matchedResources = recommendResources(userMessage, branchHint);
    const systemInstruction = buildSystemPrompt({
      currentPath,
      branchHint,
      matchedResources,
      studentName: auth.user.name,
    });

    const result = await generateAiReply({
      systemInstruction,
      userMessage,
      history,
      image,
    });

    return sendJson(res, 200, {
      ok: true,
      reply: result.text,
      provider: result.provider,
      model: result.model,
      resources: matchedResources,
      quota,
    });
  } catch (err) {
    console.error("[API /api/ai/chat] generation error:", err);
    return sendJson(res, 502, {
      ok: false,
      error:
        "Le Tuteur IA est temporairement saturé. Réessaie dans quelques secondes ou envoie ta question directement au Pr. Anass Khadir.",
    });
  }
}
