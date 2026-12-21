import { checkRateLimit, verifySupabaseRequestUser } from "../_lib/supabaseAuth.js";
import {
  PRICING_OFFERS,
  buildWhatsAppUrl,
  escapeHtml,
  formatWhatsAppDigits,
  getSupabaseServerConfig,
  getTelegramConfig,
  logNotification,
  readJsonBody,
  sendJson,
  sendTelegramPhoto,
  sendTelegramText,
  verifyTelegramConnection,
} from "../_lib/notificationProviders.js";

const REASON_LABELS = {
  blocage: "Blocage sur un exercice",
  essai: "Vérification d'un brouillon",
  probleme: "Problème technique / PDF",
};

const PUBLIC_EVENT_TYPES = new Set(["new_signup", "password_reset"]);
const AUTH_EVENT_TYPES = new Set([
  "student_message",
  "new_signup",
  "reapply_access",
  "password_reset",
  "test",
]);

function parseImageDataUrl(dataUrl) {
  if (typeof dataUrl !== "string") return null;
  const match = dataUrl.match(/^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!match) return null;
  const mime = match[1] === "image/jpg" ? "image/jpeg" : match[1];
  const ext = mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "jpg";
  const buffer = Buffer.from(match[2], "base64");
  if (!buffer.length || buffer.length > 3_500_000) return null;
  return { mime, ext, buffer };
}

function getClientIp(req) {
  const fwd = req.headers?.["x-forwarded-for"] || req.headers?.["x-real-ip"] || "";
  return String(fwd).split(",")[0].trim() || "unknown";
}

function buildPhoneLine(studentPhone) {
  const clean = String(studentPhone || "").trim().slice(0, 40);
  if (!clean) return "";
  const waDigits = formatWhatsAppDigits(clean);
  if (waDigits) {
    return `\nTél : <code>${escapeHtml(clean)}</code> · <a href="https://wa.me/${waDigits}">Ouvrir WhatsApp</a>`;
  }
  return `\nTél : <code>${escapeHtml(clean)}</code>`;
}

async function fetchProfilePhone(userId, authToken) {
  if (!userId || !authToken) return "";
  const sb = getSupabaseServerConfig();
  if (!sb.url || !sb.anonKey) return "";
  try {
    const res = await fetch(
      `${sb.url}/rest/v1/profiles?id=eq.${encodeURIComponent(userId)}&select=phone`,
      {
        headers: {
          apikey: sb.anonKey,
          Authorization: `Bearer ${authToken}`,
          Accept: "application/json",
        },
      }
    );
    if (!res.ok) return "";
    const rows = await res.json().catch(() => []);
    return Array.isArray(rows) && rows[0]?.phone ? String(rows[0].phone) : "";
  } catch {
    return "";
  }
}

export default async function handler(req, res) {
  const cfg = getTelegramConfig();

  // ── GET : statut & diagnostic en direct (réservé au professeur / admin) ──
  if (req.method === "GET") {
    const auth = await verifySupabaseRequestUser(req);
    if (!auth.authenticated || !auth.isStaff) {
      return sendJson(res, 403, { ok: false, error: "Accès réservé au professeur." });
    }

    const urlObj = new URL(req.url || "/", "http://localhost");
    const shouldVerify = urlObj.searchParams.get("verify") === "1";

    let verification = null;
    if (shouldVerify && cfg.configured) {
      verification = await verifyTelegramConnection(cfg);
    }

    return sendJson(res, 200, {
      ok: true,
      configured: cfg.configured,
      hasToken: cfg.hasToken,
      hasChatId: cfg.hasChatId,
      chatCount: cfg.chatIds.length,
      ...(verification ? { verification } : {}),
    });
  }

  if (req.method !== "POST") {
    return sendJson(res, 405, { ok: false, error: "Méthode non autorisée." });
  }

  const body = await readJsonBody(req);
  const type = String(body?.type || "student_message").trim();

  if (!AUTH_EVENT_TYPES.has(type)) {
    return sendJson(res, 400, { ok: false, error: `Type de notification inconnu : ${type}` });
  }

  // Vérification d'authentification (obligatoire sauf pour new_signup / password_reset qui peuvent arriver sans session)
  const authHeader = req.headers?.authorization || req.headers?.Authorization || "";
  const bearerToken = String(authHeader).startsWith("Bearer ")
    ? String(authHeader).slice(7).trim()
    : "";

  let auth = { authenticated: false, isStaff: false, canUseAi: false, user: null };
  if (bearerToken) {
    auth = await verifySupabaseRequestUser(req);
  }

  const isPublicAllowed = PUBLIC_EVENT_TYPES.has(type);
  if (!auth.authenticated && !isPublicAllowed) {
    return sendJson(res, 401, { ok: false, error: "Authentification requise." });
  }

  if (type === "test" && !auth.isStaff) {
    return sendJson(res, 403, { ok: false, error: "Action réservée au professeur." });
  }

  // Anti-spam / Rate limiting strict
  const ip = getClientIp(req);
  const cleanEmailKey = String(body?.studentEmail || auth.user?.email || "")
    .trim()
    .toLowerCase()
    .slice(0, 120);
  const rateKey = auth.authenticated
    ? `tg:u:${auth.user.id}:${type}`
    : `tg:pub:${ip}:${type}:${cleanEmailKey || "anon"}`;
  const limitMax = type === "test" ? 15 : auth.authenticated ? 8 : 3;
  const limitWindow = auth.authenticated ? 60_000 : 10 * 60_000;
  const rate = checkRateLimit(rateKey, limitMax, limitWindow);
  if (!rate.allowed) {
    return sendJson(res, 429, {
      ok: false,
      error: `Trop de notifications envoyées rapidement. Réessayez dans ${rate.retryAfterSec}s.`,
    });
  }

  // Vérifier les variables d'environnement Telegram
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
        sent: false,
        configured: false,
        hasToken: cfg.hasToken,
        hasChatId: cfg.hasChatId,
        error: `Variable(s) manquante(s) côté serveur : ${missing}. Ajoutez-les dans Vercel → Settings → Environment Variables (Production + Preview) puis faites un Redeploy.`,
      });
    }

    await logNotification({
      userId: auth.user?.id || null,
      recipientEmail: cleanEmailKey || null,
      channel: "telegram",
      eventType: type,
      status: "skipped",
      errorMessage: `Missing env: ${missing}`,
      authToken: bearerToken || null,
    });

    return sendJson(res, 200, {
      ok: true,
      sent: false,
      configured: false,
      missing,
      error: `Telegram non configuré (${missing} manquant).`,
    });
  }

  try {
    const nowLabel = new Date().toLocaleString("fr-FR", { timeZone: "Africa/Casablanca" });

    // 1. Test depuis le Tableau de bord Professeur
    if (type === "test") {
      const check = await verifyTelegramConnection(cfg);
      if (!check.ok) {
        return sendJson(res, 502, {
          ok: false,
          sent: false,
          configured: true,
          verification: check,
          error: check.error || "Configuration Telegram invalide.",
        });
      }

      const text =
        `<b>Notifications Telegram activées</b>\n\n` +
        `Plateforme : <b>quiz.anasskhadir.com</b>\n` +
        `Bot : @${escapeHtml(check.bot?.username || "bot")}\n` +
        `Test déclenché par : ${escapeHtml(auth.user?.name || auth.user?.email)}\n` +
        `Date : ${escapeHtml(nowLabel)}\n\n` +
        `Vous recevrez instantanément chaque :\n` +
        `• Nouvelle inscription d'étudiant\n` +
        `• Redemande d'accès\n` +
        `• Demande de code mot de passe oublié\n` +
        `• Question ou photo envoyée au professeur`;

      const results = await Promise.allSettled(
        cfg.chatIds.map((chatId) => sendTelegramText(cfg.token, chatId, text))
      );
      const sentCount = results.filter((r) => r.status === "fulfilled").length;
      if (sentCount === 0) {
        const firstErr = results.find((r) => r.status === "rejected")?.reason?.message;
        throw new Error(firstErr || "Impossible d'envoyer le message de test.");
      }

      return sendJson(res, 200, {
        ok: true,
        sent: true,
        sentCount,
        totalChats: cfg.chatIds.length,
        configured: true,
        verification: check,
      });
    }

    // 2. Construire les données de l'étudiant
    const studentName = String(body?.studentName || auth.user?.name || "Étudiant").trim().slice(0, 120);
    const studentEmail = String(body?.studentEmail || auth.user?.email || "").trim().slice(0, 160);
    let studentPhone = String(body?.studentPhone || "").trim().slice(0, 40);
    if (!studentPhone && auth.user?.id && bearerToken) {
      studentPhone = await fetchProfilePhone(auth.user.id, bearerToken);
    }

    if (isPublicAllowed && (!studentEmail || !studentEmail.includes("@"))) {
      return sendJson(res, 400, { ok: false, error: "Adresse e-mail étudiant invalide." });
    }

    let fullHtml = "";
    let parsedImage = null;
    let waButtonLabel = "";
    let waPrefillText = "";
    let dashboardBtnLabel = "Ouvrir le Tableau de bord";

    const shortName = studentName.split(/\s+/)[0] || studentName || "Étudiant";

    if (type === "new_signup") {
      fullHtml =
        `<b>Nouvelle inscription · Maths CPGE</b>\n` +
        `Élève : <b>${escapeHtml(studentName)}</b>\n` +
        `Email : <code>${escapeHtml(studentEmail)}</code>` +
        buildPhoneLine(studentPhone) +
        `\nDate : ${escapeHtml(nowLabel)}`;
      waButtonLabel = `📱 Envoyer WhatsApp à ${shortName}`;
      waPrefillText =
        `Bonjour ${studentName},\n\n` +
        `Activez votre accès CPGE & découvrez nos offres Prépasciences !\n` +
        `J'ai bien reçu votre inscription sur quiz.anasskhadir.com.\n\n` +
        `• Live Maths : 300 DH/mois\n` +
        `• Ressources Maths : 400 DH/an\n` +
        `• Ressources PC : 400 DH/an\n` +
        `• Pack Double Maths + PC : 600 DH/an\n` +
        `Détails : ${PRICING_OFFERS.tarifsUrl}\n\n` +
        `Souhaitez-vous activer un accès ou une période d'essai ?`;
      dashboardBtnLabel = "Valider / Donner essai";
    } else if (type === "reapply_access") {
      fullHtml =
        `<b>Redemande d'accès · Maths CPGE</b>\n` +
        `Élève : <b>${escapeHtml(studentName)}</b>\n` +
        `Email : <code>${escapeHtml(studentEmail)}</code>` +
        buildPhoneLine(studentPhone) +
        `\nDate : ${escapeHtml(nowLabel)}`;
      waButtonLabel = `📱 Envoyer WhatsApp à ${shortName}`;
      waPrefillText =
        `Bonjour ${studentName},\n\n` +
        `J'ai bien reçu votre nouvelle demande d'accès sur quiz.anasskhadir.com.\n` +
        `Voici nos offres Prépasciences : ${PRICING_OFFERS.tarifsUrl}\n` +
        `Dites-moi quelle formule vous souhaitez activer !`;
      dashboardBtnLabel = "Traiter la demande";
    } else if (type === "password_reset") {
      fullHtml =
        `<b>Demande de code mot de passe oublié</b>\n` +
        `Email : <code>${escapeHtml(studentEmail)}</code>` +
        buildPhoneLine(studentPhone) +
        `\nDate : ${escapeHtml(nowLabel)}`;
      waButtonLabel = `📱 Répondre sur WhatsApp`;
      waPrefillText =
        `Bonjour,\n\n` +
        `J'ai bien reçu votre demande de réinitialisation de mot de passe pour ${studentEmail} sur quiz.anasskhadir.com.\n` +
        `Je vérifie votre compte et vous envoie votre code à 6 chiffres tout de suite.`;
      dashboardBtnLabel = "Voir le code 6 chiffres";
    } else {
      // student_message (question au professeur)
      const branch = String(body?.branch || "CPGE").slice(0, 60);
      const reasonKey = String(body?.reason || "blocage");
      const reasonLabel = REASON_LABELS[reasonKey] || reasonKey;
      const currentPath = String(body?.currentPath || "/").slice(0, 140);
      const studentMessage = String(body?.studentMessage || "").trim().slice(0, 2600);
      parsedImage = parseImageDataUrl(body?.imageDataUrl);

      if (!studentMessage && !parsedImage) {
        return sendJson(res, 400, { ok: false, error: "Message vide." });
      }

      const header =
        `<b>Nouveau message élève · Maths CPGE</b>\n` +
        `Élève : <b>${escapeHtml(studentName)}</b>\n` +
        `Email : <code>${escapeHtml(studentEmail)}</code>` +
        buildPhoneLine(studentPhone) +
        `\nFilière : <b>${escapeHtml(branch)}</b> · Motif : ${escapeHtml(reasonLabel)}` +
        `\nPage : <code>${escapeHtml(currentPath)}</code>` +
        `\nDate : ${escapeHtml(nowLabel)}`;

      const msgSection = studentMessage
        ? `\n\n<b>Message :</b>\n${escapeHtml(studentMessage)}`
        : "";
      const photoNote = parsedImage ? `\n\n(Une photo d'exercice est jointe ci-dessous et dans le tableau de bord.)` : "";

      fullHtml = `${header}${msgSection}${photoNote}`;
      waButtonLabel = `📱 WhatsApp · Répondre à ${shortName}`;
      waPrefillText =
        `Bonjour ${studentName},\n\n` +
        `J'ai bien reçu votre question de Maths sur quiz.anasskhadir.com. ` +
        `Je vous réponds ici (et dans l'onglet Tuteur IA → Prof).`;
      dashboardBtnLabel = "Répondre dans le tableau de bord";
    }

    // Boutons cliquables Telegram (1 clic WhatsApp pré-rempli depuis votre téléphone 06 59 04 14 07 + Dashboard)
    const inlineRows = [];
    const waActionUrl = studentPhone ? buildWhatsAppUrl(studentPhone, waPrefillText) : "";
    if (waActionUrl) {
      inlineRows.push([{ text: waButtonLabel.slice(0, 56), url: waActionUrl }]);
    }
    inlineRows.push([{ text: dashboardBtnLabel, url: "https://quiz.anasskhadir.com/dashboard" }]);
    const replyMarkup = { inline_keyboard: inlineRows };

    // Toujours envoyer le texte EN PREMIER (rapide & fiable), puis la photo en bonus sans bloquer
    const sendResults = await Promise.allSettled(
      cfg.chatIds.map(async (chatId) => {
        await sendTelegramText(cfg.token, chatId, fullHtml, { replyMarkup });
        if (parsedImage) {
          await sendTelegramPhoto(
            cfg.token,
            chatId,
            parsedImage,
            `Photo jointe par <b>${escapeHtml(studentName)}</b> (${escapeHtml(studentEmail)})`
          ).catch((photoErr) => {
            console.warn("[telegram/notify] sendPhoto warning:", photoErr?.message || photoErr);
          });
        }
      })
    );

    const sentCount = sendResults.filter((r) => r.status === "fulfilled").length;
    const failedReason = sendResults.find((r) => r.status === "rejected")?.reason?.message || null;

    await logNotification({
      userId: auth.user?.id || null,
      recipientEmail: studentEmail || null,
      recipientPhone: studentPhone || null,
      channel: "telegram",
      eventType: type,
      status: sentCount > 0 ? "sent" : "failed",
      errorMessage: failedReason,
      metadata: { sentCount, totalChats: cfg.chatIds.length, hasImage: Boolean(parsedImage) },
      authToken: bearerToken || null,
    });

    if (sentCount === 0) {
      return sendJson(res, 502, {
        ok: false,
        sent: false,
        configured: true,
        error: failedReason || "Erreur lors de l'envoi sur Telegram.",
      });
    }

    return sendJson(res, 200, {
      ok: true,
      sent: true,
      sentCount,
      totalChats: cfg.chatIds.length,
      configured: true,
    });
  } catch (err) {
    console.error("[api/telegram/notify] error:", err);
    return sendJson(res, 502, {
      ok: false,
      sent: false,
      error: err.message || "Erreur lors de l'envoi de la notification Telegram.",
    });
  }
}
