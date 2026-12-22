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

const ALLOWED_RESOURCE_KINDS = new Set([
  "video",
  "pdf",
  "chapter",
  "concours",
  "dashboard",
  "cours",
  "passerelle",
  "iscae",
  "rubrique",
]);

function sanitizeSafeUrl(val) {
  if (typeof val !== "string") return undefined;
  const s = val.trim().slice(0, 600);
  if (/^https?:\/\//i.test(s) || (s.startsWith("/") && !s.startsWith("//"))) return s;
  return undefined;
}

function sanitizeLiveResources(rawList) {
  if (!Array.isArray(rawList)) return [];
  const out = [];
  for (const item of rawList.slice(0, 6)) {
    if (!item || typeof item !== "object" || !item.title) continue;
    const kind = ALLOWED_RESOURCE_KINDS.has(item.kind) ? item.kind : "chapter";
    const pdfUrl = sanitizeSafeUrl(item.pdfUrl);
    const videoUrl = sanitizeSafeUrl(item.videoUrl);
    const href = sanitizeSafeUrl(item.href) || "/";
    out.push({
      id: String(item.id || `live-${out.length}`).slice(0, 120),
      kind,
      badge: String(item.badge || "Ressource").slice(0, 60),
      title: String(item.title).slice(0, 160),
      subtitle: String(item.subtitle || "").slice(0, 200),
      href,
      pdfUrl,
      videoUrl,
      videoKey: typeof item.videoKey === "string" ? item.videoKey.slice(0, 120) : undefined,
      docType: typeof item.docType === "string" ? item.docType.slice(0, 24) : undefined,
      branchId: typeof item.branchId === "string" ? item.branchId.slice(0, 32) : undefined,
      chapterKey: typeof item.chapterKey === "string" ? item.chapterKey.slice(0, 120) : undefined,
      page:
        Number.isInteger(Number(item.page)) && Number(item.page) >= 1 && Number(item.page) <= 1500
          ? Number(item.page)
          : undefined,
      startSeconds:
        Number.isFinite(Number(item.startSeconds)) && Number(item.startSeconds) >= 0
          ? Math.floor(Number(item.startSeconds))
          : undefined,
      isLive: Boolean(item.isLive),
    });
  }
  return out;
}

function sanitizeStudentContext(raw) {
  if (!raw || typeof raw !== "object") return null;
  const strArr = (arr, max = 6) =>
    Array.isArray(arr)
      ? arr
          .slice(0, max)
          .filter((x) => typeof x === "string")
          .map((x) => x.slice(0, 120))
      : [];
  return {
    trackLabel: typeof raw.trackLabel === "string" ? raw.trackLabel.slice(0, 40) : "",
    trackId: typeof raw.trackId === "string" ? raw.trackId.slice(0, 16) : "",
    pct: Math.min(100, Math.max(0, Number(raw.pct) || 0)),
    done: Math.max(0, Number(raw.done) || 0),
    total: Math.max(0, Number(raw.total) || 0),
    supProgress: typeof raw.supProgress === "string" ? raw.supProgress.slice(0, 40) : "",
    speProgress: typeof raw.speProgress === "string" ? raw.speProgress.slice(0, 40) : "",
    weakChapters: strArr(raw.weakChapters, 5),
    mediumChapters: strArr(raw.mediumChapters, 5),
    nextChapters: strArr(raw.nextChapters, 4),
    pendingTasks: Array.isArray(raw.pendingTasks)
      ? raw.pendingTasks
          .slice(0, 6)
          .filter((t) => t && typeof t.text === "string")
          .map((t) => ({
            text: t.text.slice(0, 120),
            chapter: String(t.chapter || "").slice(0, 32),
            priority: t.priority === "haute" ? "haute" : t.priority === "basse" ? "basse" : "normale",
          }))
      : [],
    videosInProgress: Array.isArray(raw.videosInProgress)
      ? raw.videosInProgress
          .slice(0, 3)
          .filter((v) => v && typeof v.title === "string")
          .map((v) => ({
            title: v.title.slice(0, 100),
            position: String(v.position || "00:00").slice(0, 12),
            percent: Math.min(100, Math.max(0, Number(v.percent) || 0)),
          }))
      : [],
    completedVideosCount: Math.max(0, Number(raw.completedVideosCount) || 0),
  };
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
    const serverResources = recommendResources(userMessage, branchHint);
    const liveResources = sanitizeLiveResources(body?.liveResources);
    const studentContext = sanitizeStudentContext(body?.studentContext);

    // Merge live client-indexed resources (videos, PDFs, WordPress sync additions) ahead of server fallback
    const mergedMap = new Map();
    for (const r of [...liveResources, ...serverResources]) {
      const k = `${r.kind || "res"}:${String(r.title || "").toLowerCase().slice(0, 60)}`;
      if (!mergedMap.has(k)) mergedMap.set(k, r);
      if (mergedMap.size >= 5) break;
    }
    const matchedResources = Array.from(mergedMap.values());

    const systemInstruction = buildSystemPrompt({
      currentPath,
      branchHint,
      matchedResources,
      studentName: auth.user.name,
      studentContext,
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
