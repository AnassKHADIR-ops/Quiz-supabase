import { verifySupabaseRequestUser } from "../_lib/supabaseAuth.js";
import {
  PRICING_OFFERS,
  buildBrandedEmailHtml,
  buildOffersHtmlBlock,
  buildOffersPlainText,
  buildSupabaseServiceHeaders,
  buildWhatsAppUrl,
  cleanEnv,
  escapeHtml,
  fetchWithTimeout,
  getEmailConfig,
  getSupabaseServerConfig,
  getTelegramConfig,
  getWhatsAppConfig,
  logNotification,
  sendEmailViaResend,
  sendJson,
  sendTelegramText,
  sendWhatsAppCloudMessage,
} from "../_lib/notificationProviders.js";

const J1_TITLE = "Activez votre accès CPGE & découvrez nos offres Prépasciences";

function buildJ1EmailContent(student) {
  const name = String(student?.full_name || "").trim();
  const salutation = name ? `Bonjour ${name},` : "Bonjour,";
  const subject = J1_TITLE;

  const text = [
    J1_TITLE,
    "",
    salutation,
    "",
    `Merci de vous être inscrit(e) sur notre plateforme d'excellence en Mathématiques CPGE (${PRICING_OFFERS.platformUrl}) !`,
    "",
    "Pour vous accompagner efficacement vers la réussite de vos concours (CNC Maroc, Mines-Ponts, Centrale-Supélec, CCINP, X-ENS), voici nos formules officielles Prépasciences :",
    "",
    buildOffersPlainText(),
    "",
    "Pour activer votre accès complet ou demander une période d'essai, répondez directement sur WhatsApp :",
    `👉 WhatsApp direct : ${PRICING_OFFERS.profWhatsappUrl} (${PRICING_OFFERS.profPhone})`,
    "",
    "Bien cordialement,",
    "Professeur Anass KHADIR",
    `Email : ${PRICING_OFFERS.profEmail}`,
  ].join("\n");

  const whatsappText = [
    `*${J1_TITLE}*`,
    "",
    salutation,
    "",
    `Merci de vous être inscrit(e) sur notre plateforme CPGE Maths (${PRICING_OFFERS.platformUrl}) !`,
    "",
    "Nos formules officielles Prépasciences :",
    `- Live Maths + Suivi (Pr. Khadir) : 300 DH / mois`,
    `- Ressources Maths (sans Live) : 400 DH / an`,
    `- Ressources Physique-Chimie (sans Live) : 400 DH / an`,
    `- Pack Double Maths + PC (sans Live) : 600 DH / an`,
    "",
    `Détails : ${PRICING_OFFERS.tarifsUrl}`,
    `Répondez à ce message pour activer votre accès ou demander un essai !`,
    "",
    `Pr. Anass Khadir`,
  ].join("\n");

  const html = buildBrandedEmailHtml({
    title: J1_TITLE,
    preheader: "Découvrez nos offres Prépasciences (Live 300 DH/mois, Ressources 400–600 DH/an).",
    bodyParagraphs: [
      escapeHtml(salutation),
      `Merci de vous être inscrit(e) sur notre plateforme de Mathématiques CPGE (<strong>quiz.anasskhadir.com</strong>) !`,
      "Avez-vous eu l'occasion d'explorer nos ressources ? Pour activer votre accès complet ou demander une période d'essai, vous pouvez choisir la formule adaptée à vos objectifs ci-dessous.",
    ],
    highlightBox: {
      title: "Formules & Tarifs officiels Prépasciences (Spé 2026-2027)",
      html: buildOffersHtmlBlock(),
    },
    ctaLabel: "Voir les offres & tarifs Prépasciences",
    ctaUrl: PRICING_OFFERS.tarifsUrl,
  });

  return { subject, text, html, whatsappText };
}

// Filtrage de sécurité anti-bounce : exclure les adresses de test, les comptes rejetés/révoqués,
// et ne cibler que les inscriptions récentes (entre 24h et 7 jours) pour la relance J+1.
const TEST_EMAIL_PATTERN = /@(example\.(com|org|net)|test\.com|invalid|localhost)$/i;
const J1_MIN_AGE_MS = 24 * 60 * 60 * 1000;
const J1_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

function isEligibleJ1Student(student) {
  if (!student || !student.email) return false;
  const email = String(student.email).trim().toLowerCase();
  if (!email.includes("@") || TEST_EMAIL_PATTERN.test(email)) return false;
  if (email.startsWith("td-verify")) return false;
  const status = String(student.status || "").trim().toLowerCase();
  if (status === "rejected" || status === "revoked") return false;
  if (student.created_at) {
    const createdMs = new Date(student.created_at).getTime();
    if (!Number.isFinite(createdMs)) return false;
    const ageMs = Date.now() - createdMs;
    if (ageMs < J1_MIN_AGE_MS || ageMs > J1_MAX_AGE_MS) return false;
  }
  return true;
}

async function fetchPendingStudentsWithServiceRole(sb, limit = 50) {
  const cutoffMaxIso = new Date(Date.now() - J1_MIN_AGE_MS).toISOString();
  const cutoffMinIso = new Date(Date.now() - J1_MAX_AGE_MS).toISOString();
  const url =
    `${sb.url}/rest/v1/profiles` +
    `?role=eq.student` +
    `&status=in.(pending,approved)` +
    `&followup_j1_sent_at=is.null` +
    `&created_at=lte.${encodeURIComponent(cutoffMaxIso)}` +
    `&created_at=gte.${encodeURIComponent(cutoffMinIso)}` +
    `&select=id,full_name,email,phone,status,created_at` +
    `&order=created_at.desc` +
    `&limit=${limit}`;

  const res = await fetchWithTimeout(
    url,
    {
      headers: buildSupabaseServiceHeaders(sb.serviceRoleKey, {
        Accept: "application/json",
      }),
    },
    8000
  );

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    if (/followup_j1_sent_at/i.test(errText)) {
      throw new Error(
        "Colonne followup_j1_sent_at manquante. Exécutez la migration SQL 20261221000000_notifications_system.sql dans Supabase."
      );
    }
    throw new Error(`Erreur Supabase profiles (${res.status}) : ${errText.slice(0, 200)}`);
  }

  const rows = await res.json().catch(() => []);
  return (Array.isArray(rows) ? rows : []).filter(isEligibleJ1Student);
}

async function markSentWithServiceRole(sb, userId) {
  await fetchWithTimeout(
    `${sb.url}/rest/v1/profiles?id=eq.${encodeURIComponent(userId)}`,
    {
      method: "PATCH",
      headers: buildSupabaseServiceHeaders(sb.serviceRoleKey, {
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      }),
      body: JSON.stringify({
        followup_j1_sent_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }),
    },
    6000
  );
}

async function fetchPendingStudentsWithStaffJwt(sb, token, limit = 50) {
  const res = await fetchWithTimeout(
    `${sb.url}/rest/v1/rpc/get_pending_j1_followups`,
    {
      method: "POST",
      headers: {
        apikey: sb.anonKey,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ p_limit: limit }),
    },
    8000
  );

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    if (/get_pending_j1_followups/i.test(errText)) {
      throw new Error(
        "Fonction get_pending_j1_followups manquante. Exécutez la migration SQL 20261221000000_notifications_system.sql dans Supabase."
      );
    }
    throw new Error(`Erreur Supabase RPC (${res.status}) : ${errText.slice(0, 200)}`);
  }

  const rows = await res.json().catch(() => []);
  return (Array.isArray(rows) ? rows : []).filter(isEligibleJ1Student);
}

async function markSentWithStaffJwt(sb, token, userId) {
  await fetchWithTimeout(
    `${sb.url}/rest/v1/rpc/mark_j1_followup_sent`,
    {
      method: "POST",
      headers: {
        apikey: sb.anonKey,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ p_user_id: userId }),
    },
    6000
  );
}

async function fetchRecentlyNotifiedJ1(sb, token, useServiceRole, hours = 48, limit = 50) {
  const sinceIso = new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
  if (useServiceRole) {
    const url =
      `${sb.url}/rest/v1/profiles` +
      `?role=eq.student` +
      `&followup_j1_sent_at=gte.${encodeURIComponent(sinceIso)}` +
      `&select=id,full_name,email,phone,status,created_at,followup_j1_sent_at` +
      `&order=followup_j1_sent_at.desc` +
      `&limit=${limit}`;
    const res = await fetchWithTimeout(
      url,
      { headers: buildSupabaseServiceHeaders(sb.serviceRoleKey, { Accept: "application/json" }) },
      8000
    );
    if (!res.ok) return [];
    const rows = await res.json().catch(() => []);
    return Array.isArray(rows) ? rows : [];
  }
  const url =
    `${sb.url}/rest/v1/profiles` +
    `?role=eq.student` +
    `&followup_j1_sent_at=gte.${encodeURIComponent(sinceIso)}` +
    `&select=id,full_name,email,phone,status,created_at,followup_j1_sent_at` +
    `&order=followup_j1_sent_at.desc` +
    `&limit=${limit}`;
  const res = await fetchWithTimeout(
    url,
    {
      headers: {
        apikey: sb.anonKey,
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    },
    8000
  );
  if (!res.ok) return [];
  const rows = await res.json().catch(() => []);
  return Array.isArray(rows) ? rows : [];
}

async function sendIndividualTelegramWhatsAppAlerts(tgCfg, items, labelPrefix = "Relance J+1") {
  let sent = 0;
  let failed = 0;
  const errors = [];
  const total = items.length;

  for (let i = 0; i < total; i++) {
    const item = items[i];
    const shortName = String(item.name || item.email || "Étudiant").split(/\s+/)[0] || "Étudiant";
    const textHtml =
      `<b>${escapeHtml(labelPrefix)} (${i + 1}/${total}) · WhatsApp 1-clic</b>\n` +
      `Élève : <b>${escapeHtml(item.name)}</b>\n` +
      `Email : <code>${escapeHtml(item.email)}</code>${item.emailSent === true ? " (email ✓)" : item.emailSent === false ? " (email ✗)" : ""}\n` +
      `Tél : <code>${escapeHtml(item.phone)}</code>\n` +
      `\nAppuyez sur le bouton ci-dessous pour ouvrir WhatsApp Business et envoyer :`;

    const replyMarkup = {
      inline_keyboard: [
        [{ text: `📱 Envoyer WhatsApp à ${shortName}`.slice(0, 56), url: item.waUrl }],
      ],
    };

    const results = await Promise.allSettled(
      tgCfg.chatIds.map((chatId) => sendTelegramText(tgCfg.token, chatId, textHtml, { replyMarkup }))
    );
    const okCount = results.filter((r) => r.status === "fulfilled").length;
    if (okCount > 0) {
      sent += 1;
    } else {
      failed += 1;
      const errMsg = results.find((r) => r.status === "rejected")?.reason?.message || "Erreur Telegram";
      errors.push({ email: item.email, error: errMsg });
      console.warn("[followup-j1] Telegram item failed:", item.email, errMsg);
    }

    // Petit espacement pour garantir l'ordre et éviter tout rate-limit Telegram
    if (i < total - 1) {
      await new Promise((r) => setTimeout(r, 150));
    }
  }

  return { sent, failed, errors };
}

export default async function handler(req, res) {
  const sb = getSupabaseServerConfig();
  const emailCfg = getEmailConfig();
  const cronSecret = cleanEnv(process.env.CRON_SECRET);
  const authHeader = String(req.headers?.authorization || req.headers?.Authorization || "");
  const bearerToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";

  const isCronAuthorized = Boolean(cronSecret && bearerToken && bearerToken === cronSecret);

  let isStaff = false;
  if (!isCronAuthorized && bearerToken) {
    const auth = await verifySupabaseRequestUser(req);
    isStaff = Boolean(auth.authenticated && auth.isStaff);
  }

  if (!isCronAuthorized && !isStaff) {
    return sendJson(res, 401, { ok: false, error: "Autorisation CRON ou Professeur requise." });
  }

  const urlObj = new URL(req.url || "/", "http://localhost");
  const mode = urlObj.searchParams.get("mode") || "";

  // GET ?mode=list (utilisé par le Tableau de bord Professeur pour prévisualiser les emails J+1 en attente)
  if (req.method === "GET" && mode === "list") {
    if (!isStaff) {
      return sendJson(res, 403, { ok: false, error: "Accès réservé au professeur." });
    }
    try {
      const pending = sb.hasServiceRole
        ? await fetchPendingStudentsWithServiceRole(sb, 100)
        : await fetchPendingStudentsWithStaffJwt(sb, bearerToken, 100);
      return sendJson(res, 200, {
        ok: true,
        emailConfigured: emailCfg.configured,
        hasServiceRole: sb.hasServiceRole,
        hasCronSecret: Boolean(cronSecret),
        count: pending.length,
        students: pending,
      });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  // POST ?mode=whatsapp-digest : renvoie sur Telegram 1 bouton WhatsApp individuel par étudiant
  // ayant reçu l'email J+1 dans les dernières 48h (sans ré-envoyer aucun email).
  if (req.method === "POST" && mode === "whatsapp-digest") {
    if (!isStaff) {
      return sendJson(res, 403, { ok: false, error: "Accès réservé au professeur." });
    }
    const tgCfg = getTelegramConfig();
    if (!tgCfg.configured) {
      return sendJson(res, 503, { ok: false, error: "Telegram non configuré." });
    }
    try {
      const useServiceRole = sb.hasServiceRole;
      const recent = await fetchRecentlyNotifiedJ1(sb, bearerToken, useServiceRole, 48, 50);
      const items = recent
        .filter((s) => Boolean(String(s?.phone || "").trim()))
        .map((s) => {
          const content = buildJ1EmailContent(s);
          return {
            name: String(s.full_name || s.email).trim(),
            email: s.email,
            phone: s.phone,
            emailSent: true,
            waUrl: buildWhatsAppUrl(s.phone, content.whatsappText),
          };
        })
        .filter((it) => Boolean(it.waUrl));

      if (items.length === 0) {
        return sendJson(res, 200, { ok: true, total: 0, sent: 0, failed: 0 });
      }

      const tgRes = await sendIndividualTelegramWhatsAppAlerts(tgCfg, items, "Rappel WhatsApp J+1");
      return sendJson(res, 200, {
        ok: true,
        total: items.length,
        sent: tgRes.sent,
        failed: tgRes.failed,
        withoutPhone: recent.length - items.length,
        errors: tgRes.errors.slice(0, 10),
      });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  // Exécution de la campagne J+1 : GET (Vercel Cron) ou POST (bouton manuel Dashboard)
  if (req.method !== "GET" && req.method !== "POST") {
    return sendJson(res, 405, { ok: false, error: "Méthode non autorisée." });
  }

  if (!emailCfg.configured) {
    return sendJson(res, 503, {
      ok: false,
      configured: false,
      error: "RESEND_API_KEY manquant côté serveur. Ajoutez RESEND_API_KEY et EMAIL_FROM dans Vercel → Environment Variables.",
    });
  }

  if (isCronAuthorized && !sb.hasServiceRole) {
    return sendJson(res, 503, {
      ok: false,
      error: "SUPABASE_SERVICE_ROLE_KEY manquant côté serveur pour l'exécution automatique du Cron J+1.",
    });
  }

  try {
    const useServiceRole = sb.hasServiceRole;
    const pending = useServiceRole
      ? await fetchPendingStudentsWithServiceRole(sb, 50)
      : await fetchPendingStudentsWithStaffJwt(sb, bearerToken, 50);

    let sent = 0;
    let failed = 0;
    let whatsappSent = 0;
    const errors = [];
    const waCfg = getWhatsAppConfig();
    const waShortcutItems = [];

    for (const student of pending) {
      if (!student?.email || !String(student.email).includes("@")) continue;
      const content = buildJ1EmailContent(student);
      const sendRes = await sendEmailViaResend({
        to: student.email,
        subject: content.subject,
        text: content.text,
        html: content.html,
      });

      // Envoi simultané du même message sur WhatsApp (si WhatsApp Cloud API est configuré et téléphone présent)
      let sentWaAuto = false;
      if (waCfg.configured && student.phone) {
        const waRes = await sendWhatsAppCloudMessage({
          toPhone: student.phone,
          text: content.whatsappText,
          templateName: waCfg.templateJ1,
          templateParams: waCfg.templateJ1 ? [student.full_name || "Étudiant"] : [],
        });
        if (waRes.sent) {
          whatsappSent += 1;
          sentWaAuto = true;
        }
        await logNotification({
          userId: student.id,
          recipientPhone: student.phone,
          channel: "whatsapp",
          eventType: "followup_j1",
          status: waRes.sent ? "sent" : "failed",
          errorMessage: waRes.error || null,
          metadata: { source: isCronAuthorized ? "cron" : "manual", mode: waRes.mode || "text" },
          authToken: useServiceRole ? null : bearerToken,
        });
      }

      // Mode 0 DH : collecter pour envoyer un récapitulatif Telegram avec boutons WhatsApp 1-tap
      if (!sentWaAuto && student.phone) {
        const waUrl = buildWhatsAppUrl(student.phone, content.whatsappText);
        if (waUrl) {
          waShortcutItems.push({
            name: String(student.full_name || student.email).trim(),
            email: student.email,
            phone: student.phone,
            emailSent: sendRes.sent,
            waUrl,
          });
        }
      }

      if (sendRes.sent) {
        sent += 1;
        if (useServiceRole) {
          await markSentWithServiceRole(sb, student.id).catch(() => {});
        } else {
          await markSentWithStaffJwt(sb, bearerToken, student.id).catch(() => {});
        }
        await logNotification({
          userId: student.id,
          recipientEmail: student.email,
          channel: "email",
          eventType: "followup_j1",
          status: "sent",
          metadata: { source: isCronAuthorized ? "cron" : "manual" },
          authToken: useServiceRole ? null : bearerToken,
        });
      } else {
        failed += 1;
        errors.push({ email: student.email, error: sendRes.error });
        await logNotification({
          userId: student.id,
          recipientEmail: student.email,
          channel: "email",
          eventType: "followup_j1",
          status: "failed",
          errorMessage: sendRes.error,
          metadata: { source: isCronAuthorized ? "cron" : "manual" },
          authToken: useServiceRole ? null : bearerToken,
        });
      }
    }

    // Envoi de 1 message Telegram individuel PAR étudiant (évite la limite de taille de reply_markup
    // qui avait fait échouer silencieusement le lot 1/2 de 10 boutons).
    let telegramDigestSent = 0;
    let telegramDigestFailed = 0;
    const tgCfg = getTelegramConfig();
    if (tgCfg.configured && waShortcutItems.length > 0) {
      const tgRes = await sendIndividualTelegramWhatsAppAlerts(
        tgCfg,
        waShortcutItems,
        "Relance J+1"
      );
      telegramDigestSent = tgRes.sent;
      telegramDigestFailed = tgRes.failed;
    }

    return sendJson(res, 200, {
      ok: true,
      processed: pending.length,
      sent,
      whatsappSent,
      telegramDigestSent,
      telegramDigestFailed,
      failed,
      errors: errors.slice(0, 10),
    });
  } catch (err) {
    console.error("[api/notifications/followup-j1] error:", err);
    return sendJson(res, 500, { ok: false, error: err.message || "Erreur lors de l'envoi J+1." });
  }
}
