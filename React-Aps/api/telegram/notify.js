import { checkRateLimit, verifySupabaseRequestUser } from "../_lib/supabaseAuth.js";

const REASON_LABELS = {
  blocage: "Blocage sur un exercice",
  essai: "Vérification d'un brouillon",
  probleme: "Problème technique / PDF",
};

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
      if (raw.length > 5_000_000) req.destroy();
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

function cleanEnvValue(raw) {
  return String(raw || "")
    .trim()
    .replace(/^['"]+|['"]+$/g, "")
    .trim();
}

function getTelegramConfig() {
  const rawToken = cleanEnvValue(
    process.env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_TOKEN || ""
  );
  // Tolère un éventuel préfixe "bot" collé par erreur devant le token (ex: bot12345:ABC)
  const token = rawToken.replace(/^bot(?=\d+:)/i, "");
  const rawChatIds = cleanEnvValue(
    process.env.TELEGRAM_CHAT_ID || process.env.TELEGRAM_ADMIN_CHAT_ID || ""
  );
  const chatIds = rawChatIds
    .split(/[,\s;]+/)
    .map((x) => cleanEnvValue(x))
    .filter(Boolean);
  return {
    token,
    chatIds,
    hasToken: Boolean(token),
    hasChatId: chatIds.length > 0,
    configured: Boolean(token && chatIds.length > 0),
  };
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatWhatsAppDigits(phone) {
  const digits = String(phone || "").replace(/[^\d]/g, "");
  if (!digits) return "";
  if (digits.startsWith("0") && digits.length === 10) return `212${digits.slice(1)}`;
  return digits;
}

function parseImageDataUrl(dataUrl) {
  if (typeof dataUrl !== "string") return null;
  const match = dataUrl.match(/^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!match) return null;
  const mime = match[1] === "image/jpg" ? "image/jpeg" : match[1];
  const ext = mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "jpg";
  const buffer = Buffer.from(match[2], "base64");
  if (!buffer.length || buffer.length > 4_500_000) return null;
  return { mime, ext, buffer };
}

async function sendTelegramText(token, chatId, htmlText) {
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: htmlText,
      parse_mode: "HTML",
      disable_web_page_preview: true,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok) {
    throw new Error(data?.description || `Erreur Telegram HTTP ${res.status}`);
  }
  return data;
}

async function sendTelegramPhoto(token, chatId, parsedImg, captionHtml) {
  const form = new FormData();
  form.append("chat_id", String(chatId));
  form.append("caption", captionHtml.slice(0, 1020));
  form.append("parse_mode", "HTML");
  const blob = new Blob([parsedImg.buffer], { type: parsedImg.mime });
  form.append("photo", blob, `exercice.${parsedImg.ext}`);

  const res = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
    method: "POST",
    body: form,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok) {
    throw new Error(data?.description || `Erreur Telegram sendPhoto HTTP ${res.status}`);
  }
  return data;
}

export default async function handler(req, res) {
  const cfg = getTelegramConfig();

  // GET : statut de configuration Telegram (réservé au professeur / admin)
  if (req.method === "GET") {
    const auth = await verifySupabaseRequestUser(req);
    if (!auth.authenticated || !auth.isStaff) {
      return sendJson(res, 403, { ok: false, error: "Accès réservé au professeur." });
    }
    return sendJson(res, 200, {
      ok: true,
      configured: cfg.configured,
      hasToken: cfg.hasToken,
      hasChatId: cfg.hasChatId,
      chatCount: cfg.chatIds.length,
    });
  }

  if (req.method !== "POST") {
    return sendJson(res, 405, { ok: false, error: "Méthode non autorisée." });
  }

  const auth = await verifySupabaseRequestUser(req);
  if (!auth.authenticated || !auth.user) {
    return sendJson(res, 401, { ok: false, error: "Authentification requise." });
  }

  if (!auth.canUseAi && !auth.isStaff) {
    return sendJson(res, 403, { ok: false, error: "Accès réservé aux comptes validés." });
  }

  const rate = checkRateLimit(`tg:${auth.user.id}`, auth.isStaff ? 20 : 6, 60_000);
  if (!rate.allowed) {
    return sendJson(res, 429, {
      ok: false,
      error: `Trop d'envois rapides. Réessayez dans ${rate.retryAfterSec}s.`,
    });
  }

  const body = await readBody(req);
  const type = String(body?.type || "student_message");

  if (!cfg.configured) {
    const missing = [
      !cfg.hasToken ? "TELEGRAM_BOT_TOKEN" : null,
      !cfg.hasChatId ? "TELEGRAM_CHAT_ID" : null,
    ]
      .filter(Boolean)
      .join(" et ");

    if (type === "test") {
      return sendJson(res, 503, {
        ok: false,
        configured: false,
        hasToken: cfg.hasToken,
        hasChatId: cfg.hasChatId,
        error: `Variable(s) manquante(s) côté serveur : ${missing}. Vérifiez Vercel → Settings → Environment Variables (cochez Production) puis faites un Redeploy.`,
      });
    }
    // Pour un message élève : ne jamais bloquer l'enregistrement Supabase si Telegram n'est pas encore configuré
    return sendJson(res, 200, { ok: true, sent: false, configured: false, missing });
  }

  try {
    // 1. Test direct depuis le Tableau de bord Professeur
    if (type === "test") {
      if (!auth.isStaff) {
        return sendJson(res, 403, { ok: false, error: "Action réservée au professeur." });
      }
      const nowLabel = new Date().toLocaleString("fr-FR", { timeZone: "Africa/Casablanca" });
      const text =
        `<b>Notifications Telegram activées</b>\n\n` +
        `Plateforme : <b>quiz.anasskhadir.com</b>\n` +
        `Test déclenché par : ${escapeHtml(auth.user.name || auth.user.email)}\n` +
        `Date : ${escapeHtml(nowLabel)}\n\n` +
        `Vous recevrez désormais instantanément chaque message ou photo envoyé par vos étudiants.`;

      await Promise.all(cfg.chatIds.map((chatId) => sendTelegramText(cfg.token, chatId, text)));
      return sendJson(res, 200, { ok: true, sent: true, configured: true });
    }

    // 2. Notification instantanée d'un nouveau message élève
    const studentName = String(body?.studentName || auth.user.name || "Étudiant").slice(0, 120);
    const studentEmail = String(body?.studentEmail || auth.user.email || "").slice(0, 160);
    const studentPhone = String(body?.studentPhone || "").slice(0, 40);
    const branch = String(body?.branch || "CPGE").slice(0, 60);
    const reasonKey = String(body?.reason || "blocage");
    const reasonLabel = REASON_LABELS[reasonKey] || reasonKey;
    const currentPath = String(body?.currentPath || "/").slice(0, 140);
    const studentMessage = String(body?.studentMessage || "").trim().slice(0, 2600);
    const parsedImage = parseImageDataUrl(body?.imageDataUrl);

    if (!studentMessage && !parsedImage) {
      return sendJson(res, 400, { ok: false, error: "Message vide." });
    }

    const waDigits = formatWhatsAppDigits(studentPhone);
    const phoneLine = studentPhone
      ? waDigits
        ? `\nTél : <code>${escapeHtml(studentPhone)}</code> · <a href="https://wa.me/${waDigits}">Ouvrir WhatsApp</a>`
        : `\nTél : <code>${escapeHtml(studentPhone)}</code>`
      : "";

    const header =
      `<b>Nouveau message élève · Maths CPGE</b>\n` +
      `Élève : <b>${escapeHtml(studentName)}</b>\n` +
      `Email : <code>${escapeHtml(studentEmail)}</code>` +
      phoneLine +
      `\nFilière : <b>${escapeHtml(branch)}</b> · Motif : ${escapeHtml(reasonLabel)}` +
      `\nPage : <code>${escapeHtml(currentPath)}</code>`;

    const msgSection = studentMessage
      ? `\n\n<b>Message :</b>\n${escapeHtml(studentMessage)}`
      : "";

    const footer = `\n\n<a href="https://quiz.anasskhadir.com/dashboard">Répondre dans le tableau de bord</a>`;

    const fullHtml = `${header}${msgSection}${footer}`;

    await Promise.all(
      cfg.chatIds.map(async (chatId) => {
        if (parsedImage && fullHtml.length <= 1000) {
          try {
            await sendTelegramPhoto(cfg.token, chatId, parsedImage, fullHtml);
            return;
          } catch (photoErr) {
            console.warn("[telegram/notify] sendPhoto fallback to text:", photoErr.message);
          }
        }
        await sendTelegramText(cfg.token, chatId, fullHtml.slice(0, 4050));
        if (parsedImage) {
          await sendTelegramPhoto(
            cfg.token,
            chatId,
            parsedImage,
            `Photo jointe par <b>${escapeHtml(studentName)}</b>`
          ).catch(() => {});
        }
      })
    );

    return sendJson(res, 200, { ok: true, sent: true, configured: true });
  } catch (err) {
    console.error("[api/telegram/notify] error:", err);
    return sendJson(res, 502, {
      ok: false,
      error: err.message || "Erreur lors de l'envoi de la notification Telegram.",
    });
  }
}
