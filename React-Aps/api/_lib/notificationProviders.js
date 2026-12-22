/**
 * Utilitaires partagés pour l'envoi de notifications serveur (Telegram, Email via Resend, WhatsApp Cloud API).
 * Aucune dépendance npm supplémentaire requise (utilise uniquement fetch natif Node 18+).
 */

export const PRICING_OFFERS = {
  tarifsUrl: "https://www.prepasciences.com/#tarifs",
  platformUrl: "https://quiz.anasskhadir.com",
  siteUrl: "https://anasskhadir.com",
  profName: "Pr. Anass Khadir",
  profEmail: "anass.khadir@usmba.ac.ma",
  profPhone: "06 59 04 14 07",
  profWhatsappUrl: "https://wa.me/212659041407",
  liveMaths: "300 DH / mois",
  resourcesMaths: "400 DH / an",
  resourcesPc: "400 DH / an",
  packDouble: "600 DH / an",
};

export function cleanEnv(raw) {
  return String(raw || "")
    .trim()
    .replace(/^['"]+|['"]+$/g, "")
    .trim();
}

export function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function formatWhatsAppDigits(phone) {
  let digits = String(phone || "").replace(/[^\d]/g, "");
  if (!digits) return "";
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0") && digits.length === 10) return `212${digits.slice(1)}`;
  return digits;
}

export async function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function readJsonBody(req, maxBytes = 5_000_000) {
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
      if (raw.length > maxBytes) req.destroy();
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

export function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

export function getSupabaseServerConfig() {
  const url = cleanEnv(process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL).replace(/\/$/, "");
  const anonKey = cleanEnv(process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY);
  const serviceRoleKey = cleanEnv(process.env.SUPABASE_SERVICE_ROLE_KEY);
  return {
    url,
    anonKey,
    serviceRoleKey,
    hasServiceRole: Boolean(url && serviceRoleKey),
  };
}

// ── TELEGRAM ─────────────────────────────────────────────────────────────────

export function getTelegramConfig() {
  const rawToken = cleanEnv(process.env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_TOKEN);
  const token = rawToken.replace(/^bot(?=\d+:)/i, "");
  const rawChatIds = cleanEnv(process.env.TELEGRAM_CHAT_ID || process.env.TELEGRAM_ADMIN_CHAT_ID);
  const chatIds = rawChatIds
    .split(/[,\s;]+/)
    .map((x) => cleanEnv(x))
    .filter(Boolean);
  return {
    token,
    chatIds,
    hasToken: Boolean(token),
    hasChatId: chatIds.length > 0,
    configured: Boolean(token && chatIds.length > 0),
  };
}

export function explainTelegramError(description) {
  const d = String(description || "");
  if (/unauthorized/i.test(d)) {
    return "Token invalide (TELEGRAM_BOT_TOKEN). Vérifiez le token copié depuis @BotFather sans espaces ni préfixe 'bot'.";
  }
  if (/chat not found/i.test(d)) {
    return "Chat introuvable (TELEGRAM_CHAT_ID). Ouvrez votre bot sur Telegram, cliquez sur Démarrer (/start) et envoyez 'bonjour', puis vérifiez l'ID numérique via getUpdates.";
  }
  if (/bot was blocked/i.test(d)) {
    return "Le bot a été bloqué dans Telegram. Débloquez-le et envoyez /start.";
  }
  if (/can't parse entities/i.test(d)) {
    return "Erreur de formatage HTML du message Telegram.";
  }
  return d || "Erreur inconnue de l'API Telegram.";
}

export async function verifyTelegramConnection(cfg = getTelegramConfig()) {
  if (!cfg.hasToken) {
    return { ok: false, configured: false, reason: "TELEGRAM_BOT_TOKEN manquant" };
  }
  let bot = null;
  try {
    const meRes = await fetchWithTimeout(
      `https://api.telegram.org/bot${cfg.token}/getMe`,
      { method: "GET" },
      6000
    );
    const meData = await meRes.json().catch(() => ({}));
    if (!meRes.ok || !meData?.ok) {
      return {
        ok: false,
        configured: cfg.configured,
        tokenValid: false,
        chatValid: false,
        error: explainTelegramError(meData?.description || `HTTP ${meRes.status}`),
      };
    }
    bot = {
      id: meData.result?.id,
      username: meData.result?.username,
      firstName: meData.result?.first_name,
    };
  } catch (err) {
    return {
      ok: false,
      configured: cfg.configured,
      tokenValid: false,
      chatValid: false,
      error: `Impossible de contacter api.telegram.org (${err.message}).`,
    };
  }

  if (!cfg.hasChatId) {
    return {
      ok: false,
      configured: false,
      tokenValid: true,
      chatValid: false,
      bot,
      error: "TELEGRAM_CHAT_ID manquant.",
    };
  }

  const chatChecks = await Promise.all(
    cfg.chatIds.map(async (chatId) => {
      try {
        const res = await fetchWithTimeout(
          `https://api.telegram.org/bot${cfg.token}/getChat?chat_id=${encodeURIComponent(chatId)}`,
          { method: "GET" },
          6000
        );
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data?.ok) {
          return {
            chatId,
            valid: false,
            error: explainTelegramError(data?.description || `HTTP ${res.status}`),
          };
        }
        return {
          chatId,
          valid: true,
          type: data.result?.type,
          title: data.result?.title || data.result?.username || data.result?.first_name || "",
        };
      } catch (err) {
        return { chatId, valid: false, error: err.message };
      }
    })
  );

  const allValid = chatChecks.every((c) => c.valid);
  const firstErr = chatChecks.find((c) => !c.valid)?.error || null;
  return {
    ok: allValid,
    configured: true,
    tokenValid: true,
    chatValid: allValid,
    bot,
    chatChecks,
    error: firstErr,
  };
}

export function buildWhatsAppUrl(phone, text = "") {
  const digits = formatWhatsAppDigits(phone);
  if (!digits) return "";
  // api.whatsapp.com/send évite la redirection 302 de wa.me qui peut perdre ?text= sur Telegram / WhatsApp Business
  const encoded = text ? `&text=${encodeURIComponent(String(text).slice(0, 900))}` : "";
  return `https://api.whatsapp.com/send?phone=${digits}${encoded}`;
}

export async function sendTelegramText(token, chatId, htmlText, { parseMode = "HTML", replyMarkup = null } = {}) {
  const payload = {
    chat_id: chatId,
    text: String(htmlText || "").slice(0, 4050),
    disable_web_page_preview: true,
  };
  if (parseMode) payload.parse_mode = parseMode;
  if (replyMarkup && typeof replyMarkup === "object") {
    payload.reply_markup = replyMarkup;
  }

  const res = await fetchWithTimeout(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    },
    7500
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok) {
    // Fallback sans parse_mode si erreur d'entité HTML
    if (parseMode === "HTML" && /can't parse entities/i.test(data?.description || "")) {
      const plain = String(htmlText || "")
        .replace(/<[^>]+>/g, "")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, "&");
      return sendTelegramText(token, chatId, plain, { parseMode: null, replyMarkup });
    }
    throw new Error(explainTelegramError(data?.description || `HTTP ${res.status}`));
  }
  return data;
}

export async function sendTelegramPhoto(token, chatId, parsedImg, captionText, { parseMode = "HTML" } = {}) {
  const form = new FormData();
  form.append("chat_id", String(chatId));
  // Eviter de couper une balise HTML en plein milieu (limite Telegram caption = 1024)
  const safeCaption = String(captionText || "");
  if (parseMode === "HTML" && safeCaption.length > 980) {
    const plain = safeCaption.replace(/<[^>]+>/g, "").slice(0, 980);
    form.append("caption", plain);
  } else {
    form.append("caption", safeCaption.slice(0, 1000));
    if (parseMode) form.append("parse_mode", parseMode);
  }
  const blob = new Blob([parsedImg.buffer], { type: parsedImg.mime });
  form.append("photo", blob, `exercice.${parsedImg.ext}`);

  const res = await fetchWithTimeout(
    `https://api.telegram.org/bot${token}/sendPhoto`,
    { method: "POST", body: form },
    9000
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok) {
    throw new Error(explainTelegramError(data?.description || `sendPhoto HTTP ${res.status}`));
  }
  return data;
}

// ── EMAIL (Resend API) ───────────────────────────────────────────────────────

export function getEmailConfig() {
  const resendApiKey = cleanEnv(process.env.RESEND_API_KEY);
  const from =
    cleanEnv(process.env.EMAIL_FROM) || "Pr. Anass Khadir <onboarding@resend.dev>";
  const replyTo = cleanEnv(process.env.EMAIL_REPLY_TO) || PRICING_OFFERS.profEmail;
  return {
    resendApiKey,
    from,
    replyTo,
    configured: Boolean(resendApiKey),
  };
}

export async function sendEmailViaResend({ to, subject, text, html }) {
  const cfg = getEmailConfig();
  if (!cfg.configured) {
    return { ok: false, sent: false, configured: false, error: "RESEND_API_KEY manquant côté serveur." };
  }
  if (!to || !String(to).includes("@")) {
    return { ok: false, sent: false, configured: true, error: "Adresse e-mail destinataire invalide." };
  }

  try {
    const res = await fetchWithTimeout(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${cfg.resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: cfg.from,
          to: [String(to).trim()],
          reply_to: cfg.replyTo,
          subject: String(subject || "Notification — Pr. Anass Khadir"),
          text: String(text || ""),
          ...(html ? { html: String(html) } : {}),
        }),
      },
      9000
    );
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const errMsg = data?.message || data?.error?.message || `Erreur Resend HTTP ${res.status}`;
      return { ok: false, sent: false, configured: true, error: errMsg };
    }
    return { ok: true, sent: true, configured: true, id: data?.id || null };
  } catch (err) {
    return { ok: false, sent: false, configured: true, error: err.message || "Erreur réseau Resend." };
  }
}

export function buildBrandedEmailHtml({ title, preheader = "", bodyParagraphs = [], ctaLabel = "", ctaUrl = "", highlightBox = null }) {
  const paragraphsHtml = bodyParagraphs
    .map((p) => `<p style="margin:0 0 14px;color:#1e293b;font-size:15px;line-height:1.6;">${p}</p>`)
    .join("");

  const highlightHtml = highlightBox
    ? `<div style="margin:18px 0;padding:16px 18px;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;">
        <div style="font-weight:800;color:#162a4a;font-size:14px;margin-bottom:8px;">${escapeHtml(highlightBox.title)}</div>
        <div style="font-size:14px;color:#334155;line-height:1.65;">${highlightBox.html}</div>
      </div>`
    : "";

  const ctaHtml =
    ctaLabel && ctaUrl
      ? `<div style="margin:22px 0;text-align:center;">
          <a href="${escapeHtml(ctaUrl)}" style="display:inline-block;padding:13px 26px;border-radius:10px;background:#162a4a;color:#ffffff;font-weight:700;font-size:15px;text-decoration:none;">
            ${escapeHtml(ctaLabel)}
          </a>
        </div>`
      : "";

  return `<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;">
  ${preheader ? `<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(preheader)}</div>` : ""}
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
          <tr>
            <td style="padding:22px 26px;background:linear-gradient(135deg,#162a4a 0%,#3730a3 100%);color:#ffffff;">
              <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;opacity:0.85;">E-learning Mathématiques CPGE · Pr. Anass Khadir</div>
              <h1 style="margin:6px 0 0;font-size:21px;font-weight:800;line-height:1.3;color:#ffffff;">${escapeHtml(title)}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 26px;">
              ${paragraphsHtml}
              ${highlightHtml}
              ${ctaHtml}
              <hr style="border:none;border-top:1px solid #e2e8f0;margin:22px 0 16px;" />
              <div style="font-size:13px;color:#475569;line-height:1.6;">
                <strong style="color:#0f172a;">Pr. Anass Khadir</strong> — Mathématiques CPGE<br/>
                WhatsApp : <a href="${PRICING_OFFERS.profWhatsappUrl}" style="color:#16a34a;font-weight:700;text-decoration:none;">${PRICING_OFFERS.profPhone}</a> ·
                Email : <a href="mailto:${PRICING_OFFERS.profEmail}" style="color:#2563eb;text-decoration:none;">${PRICING_OFFERS.profEmail}</a><br/>
                Plateforme : <a href="${PRICING_OFFERS.platformUrl}" style="color:#2563eb;text-decoration:none;">quiz.anasskhadir.com</a> ·
                Tarifs : <a href="${PRICING_OFFERS.tarifsUrl}" style="color:#5b21b6;text-decoration:none;">prepasciences.com/#tarifs</a>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildOffersHtmlBlock() {
  return `
    <ul style="margin:0;padding-left:18px;color:#334155;">
      <li style="margin-bottom:8px;"><strong>Formule Live Maths + Suivi (Pr. Anass Khadir)</strong> — <strong style="color:#5b21b6;">300 DH / mois</strong> (sans engagement) : 2 séances Live/semaine (mardi &amp; jeudi 20h), modules Spé (MP, PC, PSI, TSI…), replays 4K, annales CNC &amp; concours français, groupe WhatsApp 7j/7.</li>
      <li style="margin-bottom:8px;"><strong>Ressources Maths (sans Live)</strong> — <strong style="color:#162a4a;">400 DH / an</strong> (paiement unique) : accès plateforme 24h/24, cours &amp; fiches PDF, replays 4K illimités, TD/DL &amp; annales corrigées.</li>
      <li style="margin-bottom:8px;"><strong>Ressources Physique-Chimie (sans Live, Pr. Hassan Eddams)</strong> — <strong style="color:#162a4a;">400 DH / an</strong> (paiement unique) : polycopiés officiels, replays 4K, devoirs surveillés &amp; sessions CNC corrigées.</li>
      <li><strong>★ Pack Double Maths + Physique-Chimie (sans Live — économisez 200 DH)</strong> — <strong style="color:#15803d;">600 DH / an</strong> au lieu de 800 DH (soit 50 DH/mois pour les 2 matières clés).</li>
    </ul>
    <p style="margin:10px 0 0;font-size:13px;">Détails complets : <a href="${PRICING_OFFERS.tarifsUrl}" style="color:#5b21b6;font-weight:700;">prepasciences.com/#tarifs</a></p>
  `;
}

export function buildOffersPlainText() {
  return [
    "• Formule Live Maths + Suivi (Pr. Anass Khadir) — 300 DH / mois (sans engagement)",
    "  2 séances Live/semaine (mardi & jeudi 20h), tous les modules Spé (MP, PC, PSI, TSI…), résolution annales CNC & concours français, replays 4K, groupe WhatsApp 7j/7.",
    "• Ressources Maths (sans Live) — 400 DH / an (paiement unique)",
    "  Accès plateforme 24h/24, cours & fiches PDF, replays 4K illimités, TD/DL & annales CNC/françaises corrigées.",
    "• Ressources Physique-Chimie (sans Live, Pr. Hassan Eddams) — 400 DH / an (paiement unique)",
    "  Accès 24h/24, polycopiés officiels, replays 4K (Ondes, Quantique, Électromag, Thermo), devoirs & CNC corrigés.",
    "• ★ Pack Double Maths + Physique-Chimie (sans Live — économisez 200 DH) — 600 DH / an (au lieu de 800 DH, soit 50 DH/mois)",
    "  Accès intégral Maths + PC toute l'année, replays 4K, cours, polycopiés, TD/DL, annales CNC, Mines-Ponts, Centrale & CCINP.",
    `👉 Détails complets des offres : ${PRICING_OFFERS.tarifsUrl}`,
  ].join("\n");
}

// ── WHATSAPP CLOUD API (optionnel — avec fallback 1-clic wa.me) ──────────────

export function getWhatsAppConfig() {
  const token = cleanEnv(process.env.WHATSAPP_CLOUD_TOKEN);
  const phoneNumberId = cleanEnv(process.env.WHATSAPP_PHONE_NUMBER_ID);
  const graphVersion = cleanEnv(process.env.WHATSAPP_GRAPH_VERSION) || "v21.0";
  const templateLang = cleanEnv(process.env.WHATSAPP_TEMPLATE_LANG) || "fr";
  return {
    token,
    phoneNumberId,
    graphVersion,
    templateLang,
    templateJ1: cleanEnv(process.env.WHATSAPP_TEMPLATE_J1),
    templateApproved: cleanEnv(process.env.WHATSAPP_TEMPLATE_APPROVED),
    templateTrial: cleanEnv(process.env.WHATSAPP_TEMPLATE_TRIAL),
    configured: Boolean(token && phoneNumberId),
  };
}

export async function sendWhatsAppCloudMessage({
  toPhone,
  text,
  templateName = "",
  templateParams = [],
}) {
  const cfg = getWhatsAppConfig();
  const digits = formatWhatsAppDigits(toPhone);
  if (!digits) {
    return {
      ok: false,
      sent: false,
      configured: cfg.configured,
      error: "Numéro WhatsApp de l'étudiant non renseigné.",
    };
  }
  const waUrl = `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  if (!cfg.configured) {
    return {
      ok: false,
      sent: false,
      configured: false,
      waUrl,
      error:
        "WHATSAPP_CLOUD_TOKEN / WHATSAPP_PHONE_NUMBER_ID non configurés (envoi manuel 1-clic disponible).",
    };
  }

  const useTemplate = Boolean(templateName);
  const payload = useTemplate
    ? {
        messaging_product: "whatsapp",
        to: digits,
        type: "template",
        template: {
          name: templateName,
          language: { code: cfg.templateLang },
          ...(templateParams.length > 0
            ? {
                components: [
                  {
                    type: "body",
                    parameters: templateParams.map((val) => ({
                      type: "text",
                      text: String(val || "").slice(0, 1024),
                    })),
                  },
                ],
              }
            : {}),
        },
      }
    : {
        messaging_product: "whatsapp",
        to: digits,
        type: "text",
        text: { preview_url: true, body: String(text || "").slice(0, 4000) },
      };

  try {
    const res = await fetchWithTimeout(
      `https://graph.facebook.com/${cfg.graphVersion}/${cfg.phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${cfg.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
      8500
    );
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        sent: false,
        configured: true,
        waUrl,
        error: data?.error?.message || `Erreur WhatsApp Cloud HTTP ${res.status}`,
      };
    }
    return {
      ok: true,
      sent: true,
      configured: true,
      waUrl,
      mode: useTemplate ? "template" : "text",
      messageId: data?.messages?.[0]?.id || null,
    };
  } catch (err) {
    return {
      ok: false,
      sent: false,
      configured: true,
      waUrl,
      error: err.message || "Erreur réseau WhatsApp Cloud.",
    };
  }
}

export async function sendWhatsAppCloudText({ toPhone, text }) {
  return sendWhatsAppCloudMessage({ toPhone, text });
}

export function buildSupabaseServiceHeaders(serviceRoleKey, extra = {}) {
  const key = cleanEnv(serviceRoleKey);
  const headers = { apikey: key, ...extra };
  // Les anciennes clés legacy service_role sont des JWT (eyJ...) et acceptent Authorization: Bearer.
  // Les nouvelles clés sb_secret_... ne sont PAS des JWT : ne pas les envoyer en Bearer.
  if (key && !key.startsWith("sb_secret_")) {
    headers.Authorization = `Bearer ${key}`;
  }
  return headers;
}

// ── LOGGING DANS SUPABASE (best-effort) ──────────────────────────────────────

export async function logNotification({
  userId = null,
  recipientEmail = null,
  recipientPhone = null,
  channel,
  eventType,
  status,
  errorMessage = null,
  metadata = {},
  authToken = null,
}) {
  const sb = getSupabaseServerConfig();
  if (!sb.url) return;

  let headers = null;
  if (sb.serviceRoleKey) {
    headers = buildSupabaseServiceHeaders(sb.serviceRoleKey, {
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    });
  } else if (sb.anonKey && authToken) {
    headers = {
      apikey: sb.anonKey,
      Authorization: `Bearer ${authToken}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    };
  }
  if (!headers) return;

  try {
    await fetchWithTimeout(
      `${sb.url}/rest/v1/notification_logs`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          user_id: userId || null,
          recipient_email: recipientEmail || null,
          recipient_phone: recipientPhone || null,
          channel,
          event_type: eventType,
          status,
          error_message: errorMessage ? String(errorMessage).slice(0, 500) : null,
          metadata,
        }),
      },
      4000
    );
  } catch {
    // Logging best-effort — ne bloque jamais la notification
  }
}
