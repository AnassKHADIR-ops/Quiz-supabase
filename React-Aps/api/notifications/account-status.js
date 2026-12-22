import { verifySupabaseRequestUser } from "../_lib/supabaseAuth.js";
import {
  PRICING_OFFERS,
  buildBrandedEmailHtml,
  buildOffersHtmlBlock,
  buildOffersPlainText,
  buildWhatsAppUrl,
  escapeHtml,
  getEmailConfig,
  getSupabaseServerConfig,
  getTelegramConfig,
  getWhatsAppConfig,
  logNotification,
  readJsonBody,
  sendEmailViaResend,
  sendJson,
  sendTelegramText,
  sendWhatsAppCloudMessage,
} from "../_lib/notificationProviders.js";

function formatExpiry(dateStr) {
  if (!dateStr) return "";
  try {
    return new Date(dateStr).toLocaleString("fr-FR", {
      timeZone: "Africa/Casablanca",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return String(dateStr);
  }
}

export default async function handler(req, res) {
  const auth = await verifySupabaseRequestUser(req);
  if (!auth.authenticated || !auth.isStaff) {
    return sendJson(res, 403, { ok: false, error: "Accès réservé au professeur / administrateur." });
  }

  // GET : statut global des canaux Email (Resend), WhatsApp Cloud API, Supabase Service Role
  if (req.method === "GET") {
    const emailCfg = getEmailConfig();
    const waCfg = getWhatsAppConfig();
    const sbCfg = getSupabaseServerConfig();
    return sendJson(res, 200, {
      ok: true,
      email: { configured: emailCfg.configured, from: emailCfg.from },
      whatsapp: { configured: waCfg.configured },
      cron: {
        hasServiceRole: sbCfg.hasServiceRole,
        hasCronSecret: Boolean(process.env.CRON_SECRET),
        ready: Boolean(emailCfg.configured && sbCfg.hasServiceRole),
      },
    });
  }

  if (req.method !== "POST") {
    return sendJson(res, 405, { ok: false, error: "Méthode non autorisée." });
  }

  const authHeader = req.headers?.authorization || req.headers?.Authorization || "";
  const bearerToken = String(authHeader).startsWith("Bearer ")
    ? String(authHeader).slice(7).trim()
    : "";

  const body = await readJsonBody(req);
  const event = String(body?.event || "").trim(); // "approved" | "trial"
  const studentId = body?.userId ? String(body.userId) : null;
  const studentName = String(body?.fullName || body?.name || "").trim().slice(0, 120);
  const studentEmail = String(body?.email || "").trim().toLowerCase().slice(0, 160);
  const studentPhone = String(body?.phone || "").trim().slice(0, 40);
  const trialDays = Math.max(1, Math.min(365, parseInt(body?.trialDays, 10) || 7));
  const trialExpiresAt = body?.trialExpiresAt ? String(body.trialExpiresAt) : "";

  if (!["approved", "trial"].includes(event)) {
    return sendJson(res, 400, { ok: false, error: "Événement invalide ('approved' ou 'trial' attendu)." });
  }
  if (!studentEmail || !studentEmail.includes("@")) {
    return sendJson(res, 400, { ok: false, error: "Adresse e-mail étudiant manquante ou invalide." });
  }

  const salutation = studentName ? `Bonjour ${studentName},` : "Bonjour,";
  const expiryLabel = formatExpiry(trialExpiresAt) || `dans ${trialDays} jour${trialDays > 1 ? "s" : ""}`;

  let subject = "";
  let emailText = "";
  let emailHtml = "";
  let whatsappText = "";

  if (event === "approved") {
    subject = "✅ Votre compte CPGE Maths est validé — Accès activé !";
    emailText = [
      salutation,
      "",
      `Excellente nouvelle ! Votre compte sur la plateforme CPGE Maths (${PRICING_OFFERS.platformUrl}) vient d'être validé par Pr. Anass Khadir.`,
      "",
      `Vous pouvez vous connecter dès maintenant : ${PRICING_OFFERS.platformUrl}/login`,
      "",
      "Pour consulter toutes nos formules Prépasciences :",
      buildOffersPlainText(),
      "",
      `WhatsApp : ${PRICING_OFFERS.profWhatsappUrl} (${PRICING_OFFERS.profPhone})`,
      "Bonne préparation aux concours !",
      "Pr. Anass Khadir",
    ].join("\n");

    emailHtml = buildBrandedEmailHtml({
      title: "Votre compte est validé ✅",
      preheader: "Votre accès à la plateforme CPGE Maths est désormais actif.",
      bodyParagraphs: [
        escapeHtml(salutation),
        `Excellente nouvelle ! Votre compte sur la plateforme <strong>CPGE Maths</strong> (<code>${escapeHtml(studentEmail)}</code>) vient d'être <strong>validé</strong> par Pr. Anass Khadir.`,
        "Vous pouvez dès maintenant vous connecter pour accéder à vos cours, replays, polycopiés PDF, QCM corrigés et au Tuteur IA Maths.",
      ],
      highlightBox: {
        title: "Formules & Offres Prépasciences",
        html: buildOffersHtmlBlock(),
      },
      ctaLabel: "Accéder à mon espace étudiant",
      ctaUrl: `${PRICING_OFFERS.platformUrl}/login`,
    });

    whatsappText =
      `${salutation}\n\n` +
      `Excellente nouvelle ! Votre compte sur la plateforme CPGE Maths (quiz.anasskhadir.com) vient d'être *validé* par Pr. Anass Khadir ✅\n\n` +
      `Email : ${studentEmail}\n` +
      `Connexion directe : ${PRICING_OFFERS.platformUrl}/login\n\n` +
      `Nos offres Prépasciences (Live 300 DH/mois · Ressources 400 DH/an · Pack Double 600 DH/an) :\n${PRICING_OFFERS.tarifsUrl}\n\n` +
      `Bonne préparation aux concours !\nPr. Anass Khadir`;
  } else {
    subject = `⏳ Votre période d'essai de ${trialDays} jour${trialDays > 1 ? "s" : ""} est activée !`;
    emailText = [
      salutation,
      "",
      `Une période d'essai de ${trialDays} jour${trialDays > 1 ? "s" : ""} vient d'être activée sur votre compte CPGE Maths (${PRICING_OFFERS.platformUrl}).`,
      `Fin de la période d'essai : ${expiryLabel}`,
      "",
      `Connectez-vous dès maintenant : ${PRICING_OFFERS.platformUrl}/login`,
      "",
      "Pour continuer après votre essai, voici nos formules officielles Prépasciences :",
      buildOffersPlainText(),
      "",
      `Des questions ? Contactez-moi sur WhatsApp : ${PRICING_OFFERS.profWhatsappUrl} (${PRICING_OFFERS.profPhone})`,
      "Pr. Anass Khadir",
    ].join("\n");

    emailHtml = buildBrandedEmailHtml({
      title: `Période d'essai activée (${trialDays}j) ⏳`,
      preheader: `Votre essai est actif jusqu'au ${expiryLabel}.`,
      bodyParagraphs: [
        escapeHtml(salutation),
        `Une <strong>période d'essai de ${trialDays} jour${trialDays > 1 ? "s" : ""}</strong> vient d'être activée sur votre compte (<code>${escapeHtml(studentEmail)}</code>).`,
        `<strong>Date de fin automatique :</strong> ${escapeHtml(expiryLabel)}.`,
        "Profitez de cet accès pour tester nos cours, replays vidéo, annales corrigées et le Tuteur IA Maths !",
      ],
      highlightBox: {
        title: "Continuer après votre essai — Offres Prépasciences",
        html: buildOffersHtmlBlock(),
      },
      ctaLabel: "Profiter de mon accès d'essai",
      ctaUrl: `${PRICING_OFFERS.platformUrl}/login`,
    });

    whatsappText =
      `${salutation}\n\n` +
      `Une *période d'essai de ${trialDays} jour${trialDays > 1 ? "s" : ""}* vient d'être activée sur votre compte CPGE Maths (quiz.anasskhadir.com) ⏳\n\n` +
      `Email : ${studentEmail}\n` +
      `Fin de l'essai : ${expiryLabel}\n` +
      `Connexion : ${PRICING_OFFERS.platformUrl}/login\n\n` +
      `Nos offres Prépasciences (Live 300 DH/mois · Ressources 400 DH/an · Pack Double 600 DH/an) :\n${PRICING_OFFERS.tarifsUrl}\n\n` +
      `Pr. Anass Khadir`;
  }

  const waCfg = getWhatsAppConfig();
  const waTemplateName = event === "approved" ? waCfg.templateApproved : waCfg.templateTrial;
  const waTemplateParams =
    event === "approved"
      ? [studentName || "Étudiant", studentEmail]
      : [studentName || "Étudiant", `${trialDays} jour${trialDays > 1 ? "s" : ""}`, expiryLabel];

  // Envoi parallèle Email + WhatsApp Cloud API (si configuré)
  const [emailRes, whatsappRes] = await Promise.all([
    sendEmailViaResend({ to: studentEmail, subject, text: emailText, html: emailHtml }),
    sendWhatsAppCloudMessage({
      toPhone: studentPhone,
      text: whatsappText,
      templateName: waTemplateName,
      templateParams: waTemplateName ? waTemplateParams : [],
    }),
  ]);

  // Mode 0 DH (1-tap) : si WhatsApp Cloud API n'a pas envoyé automatiquement, envoyer un bouton cliquable
  // directement sur le Telegram du professeur pour ouvrir WhatsApp Business (06 59 04 14 07) en 1 tap.
  let telegramShortcutSent = false;
  const tgCfg = getTelegramConfig();
  if (!whatsappRes.sent && tgCfg.configured && studentPhone) {
    const shortName = (studentName || studentEmail).split(/\s+/)[0] || "l'étudiant";
    const waUrl = whatsappRes.waUrl || buildWhatsAppUrl(studentPhone, whatsappText);
    const tgHtml =
      `<b>${event === "trial" ? `Période d'essai activée (${trialDays}j)` : "Compte validé"} · Action WhatsApp 1-clic</b>\n` +
      `Élève : <b>${escapeHtml(studentName || "Étudiant")}</b>\n` +
      `Email : <code>${escapeHtml(studentEmail)}</code> (${emailRes.sent ? "email envoyé auto ✓" : "email non envoyé"})\n` +
      `Tél : <code>${escapeHtml(studentPhone)}</code>\n` +
      (event === "trial" ? `Fin essai : ${escapeHtml(expiryLabel)}\n` : "") +
      `\nAppuyez sur le bouton ci-dessous pour ouvrir WhatsApp Business (puis Envoyer).\n` +
      `\n<i>Secours 1-tap copier :</i>\n<pre>${escapeHtml(whatsappText)}</pre>`;

    const tgResults = await Promise.allSettled(
      tgCfg.chatIds.map((chatId) =>
        sendTelegramText(tgCfg.token, chatId, tgHtml, {
          replyMarkup: {
            inline_keyboard: waUrl
              ? [[{ text: `📱 Envoyer WhatsApp à ${shortName}`.slice(0, 56), url: waUrl }]]
              : [],
          },
        })
      )
    );
    telegramShortcutSent = tgResults.some((r) => r.status === "fulfilled");
  }

  // Journalisation best-effort
  await Promise.all([
    logNotification({
      userId: studentId,
      recipientEmail: studentEmail,
      channel: "email",
      eventType: event === "approved" ? "account_approved" : "trial_granted",
      status: emailRes.sent ? "sent" : emailRes.configured ? "failed" : "skipped",
      errorMessage: emailRes.error || null,
      metadata: { trialDays: event === "trial" ? trialDays : null },
      authToken: bearerToken,
    }),
    logNotification({
      userId: studentId,
      recipientPhone: studentPhone || null,
      channel: "whatsapp",
      eventType: event === "approved" ? "account_approved" : "trial_granted",
      status: whatsappRes.sent ? "sent" : whatsappRes.configured ? "failed" : "skipped",
      errorMessage: whatsappRes.error || null,
      metadata: { trialDays: event === "trial" ? trialDays : null },
      authToken: bearerToken,
    }),
  ]);

  return sendJson(res, 200, {
    ok: true,
    event,
    email: emailRes,
    whatsapp: whatsappRes,
    telegramShortcutSent,
    whatsappText,
    emailSubject: subject,
    emailBody: emailText,
  });
}
