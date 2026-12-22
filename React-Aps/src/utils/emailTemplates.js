/**
 * Utilitaires pour la génération de messages, emails et messages WhatsApp
 * Expéditeur : anass.khadir@usmba.ac.ma
 * WhatsApp : +212659041407
 * Offres officielles : https://www.prepasciences.com/#tarifs
 */

export const PROF_INFO = {
  name: "Professeur Anass KHADIR",
  email: "anass.khadir@usmba.ac.ma",
  phone: "06 59 04 14 07",
  phoneIntl: "+212659041407",
  whatsappUrl: "https://wa.me/212659041407",
  platformUrl: "https://quiz.anasskhadir.com",
  siteUrl: "https://anasskhadir.com",
  tarifsUrl: "https://www.prepasciences.com/#tarifs",
  liveMathsPrice: "300 DH / mois",
  resourcesMathsPrice: "400 DH / an",
  resourcesPcPrice: "400 DH / an",
  resourcesPackPrice: "600 DH / an",
  annualPrice: "300 DH/mois (Live) · 400–600 DH/an (Ressources)",
};

export const PREPASCIENCES_OFFERS_TEXT = `📌 Nos formules & tarifs officiels (Spé 2026-2027) — Prépasciences :

1️⃣ Formule Live Maths + Suivi (Pr. Anass Khadir) — ${PROF_INFO.liveMathsPrice} (sans engagement)
   • 2 séances Live / semaine (Mardi & Jeudi à 20h)
   • Tous les modules Spé (MP, PC, PSI, TSI… : Dunford, EVN, Séries…)
   • Résolution d'annales CNC & concours français
   • Replays 4K & fiches de lemmes téléchargeables
   • Groupe WhatsApp 7j/7 avec Pr. Anass Khadir

2️⃣ Accès Ressources Maths (sans Live, Pr. Anass Khadir) — ${PROF_INFO.resourcesMathsPrice}
   • Paiement unique pour toute l'année scolaire (accès 24h/24)
   • Tous les cours & fiches de synthèse PDF
   • Replays vidéo 4K enregistrés illimités
   • TD, DL & problèmes classiques corrigés
   • Annales CNC & concours français corrigées

3️⃣ Accès Ressources Physique-Chimie (sans Live, Pr. Hassan Eddams) — ${PROF_INFO.resourcesPcPrice}
   • Paiement unique pour toute l'année scolaire (accès 24h/24)
   • Polycopiés officiels, fiches méthodes & résumés téléchargeables
   • Replays vidéo 4K (Ondes, Quantique, Électromagnétisme, Thermo)
   • Devoirs surveillés & sessions CNC corrigées

4️⃣ ★ Pack Double — Ressources Maths + Physique-Chimie (sans Live) — ${PROF_INFO.resourcesPackPrice} (au lieu de 800 DH)
   • Meilleur choix : économisez 200 DH (soit 50 DH/mois pour les 2 matières clés !)
   • Accès intégral Pôle Maths (Pr. Khadir) + Pôle PC (Pr. Eddams)
   • Replays vidéo 4K illimités, cours, polycopiés, TD/DL & devoirs surveillés
   • Banque d'annales CNC, Mines-Ponts, Centrale & CCINP

👉 Détails complets des offres : ${PROF_INFO.tarifsUrl}`;

export function formatWhatsAppDigits(phone) {
  let digits = String(phone || "").replace(/[^\d]/g, "");
  if (!digits) return "";
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0") && digits.length === 10) return `212${digits.slice(1)}`;
  return digits;
}

export function buildWhatsAppDirectUrl(phone, text) {
  const digits = formatWhatsAppDigits(phone);
  const encoded = encodeURIComponent(text || "");
  return digits
    ? `https://api.whatsapp.com/send?phone=${digits}&text=${encoded}`
    : `https://api.whatsapp.com/send?text=${encoded}`;
}

export function formatDateCasablanca(dateStr) {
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

export function buildAccountValidatedWhatsAppText({ name, email }) {
  const salutation = name ? `Bonjour ${name},` : "Bonjour,";
  return `${salutation}

Excellente nouvelle ! Votre compte sur la plateforme CPGE Maths (quiz.anasskhadir.com) vient d'être *validé* par Pr. Anass Khadir ✅

Email : ${email || ""}
Accès direct : ${PROF_INFO.platformUrl}/login

Vous avez désormais accès à vos cours, replays, polycopiés PDF, QCM et au Tuteur IA Maths.
Pour découvrir toutes nos formules (Live Maths 300 DH/mois, Ressources 400 DH/an, Pack Double Maths + PC 600 DH/an) :
${PROF_INFO.tarifsUrl}

Bonne préparation aux concours !
Pr. Anass Khadir`;
}

export function buildTrialGrantedWhatsAppText({ name, email, days, expiresAt }) {
  const salutation = name ? `Bonjour ${name},` : "Bonjour,";
  const expiryLabel = expiresAt ? formatDateCasablanca(expiresAt) : `dans ${days} jour${days > 1 ? "s" : ""}`;
  return `${salutation}

Une *période d'essai de ${days} jour${days > 1 ? "s" : ""}* vient d'être activée sur votre compte CPGE Maths (quiz.anasskhadir.com) ⏳

Email : ${email || ""}
Fin de l'essai : ${expiryLabel}
Connexion : ${PROF_INFO.platformUrl}/login

Profitez de votre essai pour tester nos cours, replays, annales corrigées et le Tuteur IA !
Pour prolonger après votre essai, découvrez nos offres Prépasciences (Live 300 DH/mois, Ressources 400 DH/an, Pack Double 600 DH/an) :
${PROF_INFO.tarifsUrl}

Pr. Anass Khadir`;
}

export const EMAIL_TEMPLATES = {
  adhesion: {
    id: "adhesion",
    title: "Offres Prépasciences (Live 300 DH/mois · Ressources 400–600 DH/an)",
    getSubject: () => `🎓 Nos offres Prépasciences & votre accès CPGE — Professeur Anass Khadir`,
    getBody: (name) => {
      const salutation = name ? `Bonjour ${name},` : "Bonjour,";
      return `${salutation}

J'ai bien reçu votre inscription sur notre plateforme d'excellence en Mathématiques CPGE (${PROF_INFO.platformUrl}).

Pour vous accompagner efficacement vers la réussite de vos concours (CNC Maroc, Mines-Ponts, Centrale-Supélec, CCINP, X-ENS), voici nos formules officielles Prépasciences :

${PREPASCIENCES_OFFERS_TEXT}

📱 Comment activer votre accès dès aujourd'hui ?
Pour choisir votre formule, convenir des modalités et activer immédiatement votre Espace Membre, écrivez-moi directement sur WhatsApp :
👉 WhatsApp direct : ${PROF_INFO.whatsappUrl}
👉 Téléphone / WhatsApp : ${PROF_INFO.phone}

Excellente continuation et à très bientôt,

Bien cordialement,

${PROF_INFO.name}
Enseignant-chercheur en Mathématiques CPGE
Email : ${PROF_INFO.email}
Tél / WhatsApp : ${PROF_INFO.phone}
Offres & Tarifs : ${PROF_INFO.tarifsUrl}
Plateforme : ${PROF_INFO.platformUrl}`;
    },
  },

  followup_j1: {
    id: "followup_j1",
    title: "Activez votre accès CPGE & découvrez nos offres Prépasciences",
    getSubject: () => `Activez votre accès CPGE & découvrez nos offres Prépasciences`,
    getBody: (name) => {
      const salutation = name ? `Bonjour ${name},` : "Bonjour,";
      return `Activez votre accès CPGE & découvrez nos offres Prépasciences

${salutation}

Merci de vous être inscrit(e) sur notre plateforme de Mathématiques CPGE (${PROF_INFO.platformUrl}) !

Avez-vous eu l'occasion d'explorer nos ressources ? Si vous souhaitez activer votre accès complet ou demander une période d'essai, n'hésitez pas à me contacter directement sur WhatsApp.

${PREPASCIENCES_OFFERS_TEXT}

👉 WhatsApp direct : ${PROF_INFO.whatsappUrl} (${PROF_INFO.phone})

Bien cordialement,

${PROF_INFO.name}
Email : ${PROF_INFO.email}
Tél / WhatsApp : ${PROF_INFO.phone}`;
    },
  },

  account_approved: {
    id: "account_approved",
    title: "Compte validé (Accès activé)",
    getSubject: () => `✅ Votre compte CPGE Maths est validé — Accès activé !`,
    getBody: (name) => {
      const salutation = name ? `Bonjour ${name},` : "Bonjour,";
      return `${salutation}

Votre compte sur notre plateforme CPGE Maths (${PROF_INFO.platformUrl}) vient d'être validé !

Vous pouvez vous connecter dès maintenant pour accéder à l'ensemble de vos ressources (cours, replays, polycopiés PDF, QCM corrigés et Tuteur IA Maths) :
👉 ${PROF_INFO.platformUrl}/login

Pour consulter toutes nos formules Prépasciences :
👉 ${PROF_INFO.tarifsUrl}

Excellente préparation aux concours,

${PROF_INFO.name}
Email : ${PROF_INFO.email}
Tél / WhatsApp : ${PROF_INFO.phone}`;
    },
  },

  trial_granted: {
    id: "trial_granted",
    title: "Période d'essai activée",
    getSubject: () => `⏳ Votre période d'essai CPGE Maths est activée !`,
    getBody: (name) => {
      const salutation = name ? `Bonjour ${name},` : "Bonjour,";
      return `${salutation}

Une période d'essai vient d'être activée sur votre compte (${PROF_INFO.platformUrl}).
Connectez-vous dès maintenant pour profiter de nos cours, replays, annales corrigées et du Tuteur IA :
👉 ${PROF_INFO.platformUrl}/login

Pour poursuivre après votre période d'essai, voici nos offres Prépasciences :

${PREPASCIENCES_OFFERS_TEXT}

Des questions ? Écrivez-moi sur WhatsApp : ${PROF_INFO.whatsappUrl} (${PROF_INFO.phone})

Bien cordialement,

${PROF_INFO.name}
Email : ${PROF_INFO.email}`;
    },
  },

  rappel: {
    id: "rappel",
    title: "Rappel d'inscription en attente",
    getSubject: () => `🔔 Finalisation de votre inscription CPGE Maths — Prof. Anass Khadir`,
    getBody: (name) => {
      const salutation = name ? `Bonjour ${name},` : "Bonjour,";
      return `${salutation}

Votre compte sur notre plateforme de Mathématiques CPGE (${PROF_INFO.platformUrl}) est actuellement en attente d'approbation.

${PREPASCIENCES_OFFERS_TEXT}

Pour choisir votre formule et débloquer vos accès dès maintenant, écrivez-moi directement sur WhatsApp :
👉 WhatsApp direct : ${PROF_INFO.whatsappUrl} (${PROF_INFO.phone})

Bien cordialement,

${PROF_INFO.name}
Email : ${PROF_INFO.email}
Tél / WhatsApp : ${PROF_INFO.phone}`;
    },
  },

  reactivation: {
    id: "reactivation",
    title: "Proposition de réactivation / renouvellement",
    getSubject: () => `Réactivation de votre compte CPGE Maths — Prof. Anass Khadir`,
    getBody: (name) => {
      const salutation = name ? `Bonjour ${name},` : "Bonjour,";
      return `${salutation}

Je vous contacte concernant votre compte sur notre plateforme de Mathématiques CPGE (${PROF_INFO.platformUrl}).

De nouvelles séances en direct, des replays vidéo et de nouvelles fiches de concours ont été ajoutés récemment à l'Espace Membre.

${PREPASCIENCES_OFFERS_TEXT}

Si vous souhaitez renouveler ou réactiver votre accès, contactez-moi directement sur WhatsApp :
👉 WhatsApp direct : ${PROF_INFO.whatsappUrl} (${PROF_INFO.phone})

Bien cordialement,

${PROF_INFO.name}
Email : ${PROF_INFO.email}`;
    },
  },

  quiz_submission: {
    id: "quiz_submission",
    title: "Invitation suite à un test / QCM",
    getSubject: () => `📊 Suite à votre test sur la plateforme CPGE Maths — Prof. Anass Khadir`,
    getBody: (name) => {
      const salutation = name ? `Bonjour ${name},` : "Bonjour,";
      return `${salutation}

J'ai bien noté votre participation à nos tests d'évaluation sur notre plateforme CPGE (${PROF_INFO.platformUrl}).

Pour approfondir les notions et maximiser vos chances aux concours (CNC, CCINP, Mines, Centrale), découvrez nos formules Prépasciences :

${PREPASCIENCES_OFFERS_TEXT}

N'hésitez pas à m'écrire sur WhatsApp pour convenir des modalités et activer vos accès :
👉 WhatsApp direct : ${PROF_INFO.whatsappUrl} (${PROF_INFO.phone})

Bien cordialement,

${PROF_INFO.name}
Email : ${PROF_INFO.email}`;
    },
  },
};

/**
 * Construit l'URL officielle de composition Gmail Web
 */
export function buildGmailComposeUrl({ to, subject, body }) {
  const params = new URLSearchParams();
  params.set("view", "cm");
  params.set("fs", "1");
  if (to) params.set("to", to);
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

/**
 * Construit l'URL de protocole standard mailto:
 */
export function buildMailtoUrl({ to, subject, body }) {
  const encTo = encodeURIComponent(to || "");
  const encSubject = encodeURIComponent(subject || "");
  const encBody = encodeURIComponent(body || "");
  return `mailto:${encTo}?subject=${encSubject}&body=${encBody}`;
}

/**
 * Ouvre directement l'interface de composition Gmail Web dans un nouvel onglet
 */
export function openGmailDirectly({ to, subject, body }) {
  const url = buildGmailComposeUrl({ to, subject, body });
  window.open(url, "_blank", "noopener,noreferrer");
}

/**
 * Ouvre le client de messagerie par défaut (Outlook, Apple Mail, etc.)
 */
export function openMailtoDirectly({ to, subject, body }) {
  const url = buildMailtoUrl({ to, subject, body });
  window.location.href = url;
}
