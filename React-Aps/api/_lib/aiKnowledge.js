import { CPGE_CURRICULUM } from "../../src/data/coursesBranchesData.js";
import { DEFAULT_CONCOURS } from "../../src/data/concoursData.js";
import { PASSERELLE_DATA } from "../../src/data/passerelleData.js";
import { PASSERELLE_BAC_DATA } from "../../src/data/passerelleBacData.js";
import { ISCAE_PDF_CATALOG } from "../../src/data/iscae/iscaePdfCatalog.js";

const STOPWORDS = new Set([
  "le", "la", "les", "un", "une", "des", "du", "de", "d", "au", "aux", "et", "ou",
  "en", "dans", "sur", "pour", "par", "avec", "sans", "sous", "vers", "chez",
  "je", "tu", "il", "elle", "on", "nous", "vous", "ils", "elles", "mon", "ma", "mes",
  "ton", "ta", "tes", "son", "sa", "ses", "ce", "cet", "cette", "ces", "qui", "que",
  "quoi", "dont", "est", "sont", "etre", "avoir", "faire", "peux", "peut", "veux",
  "svp", "stp", "bonjour", "salut", "merci", "aide", "aider", "moi", "explique",
  "expliquer", "comment", "pourquoi", "quand", "quel", "quelle", "quels", "quelles",
  "cours", "exercice", "exercices", "question", "probleme", "chapitre", "maths", "math",
]);

export function normalizeText(text) {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function tokenize(text) {
  return normalizeText(text)
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOPWORDS.has(w));
}

const PLATFORM_RUBRIQUES = [
  {
    id: "rub-cours",
    kind: "rubrique",
    badge: "Cours Maths CPGE",
    title: "Cours & TD Mathématiques CPGE (Sup & Spé)",
    subtitle: "Filières TSI 1, MPSI, PCSI, MP/MP*, PSI, PC, TSI 2 — Fiches, TD corrigés & vidéos",
    href: "/cours",
    keywords: "cours cpge mpsi mp psi pc tsi1 tsi2 algebre analyse probabilites reduction series evn",
  },
  {
    id: "rub-concours",
    kind: "rubrique",
    badge: "Annales Concours",
    title: "Annales Concours CPGE (CNC, Mines-Ponts, Centrale, CCINP, X-ENS)",
    subtitle: "Énoncés officiels & corrigés détaillés Maths MP, PSI, TSI (2000–2026)",
    href: "/concours-cpge",
    keywords: "annale annales concours cnc mines ponts centrale supelec ccinp x ens epreuve sujet sujet corrige",
  },
  {
    id: "rub-passerelle",
    kind: "rubrique",
    badge: "Passerelle Sup → Spé",
    title: "Passerelle Sup → Spé (Révisions de rentrée)",
    subtitle: "Fiches de transition MPSI→MP, PCSI→PC/PSI, TSI1→TSI2",
    href: "/passerelle",
    keywords: "passerelle sup spe transition rentree revision ete",
  },
  {
    id: "rub-passerelle-bac",
    kind: "rubrique",
    badge: "Passerelle Bac → Prépa",
    title: "Passerelle Bac → Prépa (Entrée 1ère année)",
    subtitle: "Exercices corrigés & vidéos pour préparer son entrée en CPGE",
    href: "/passerelle-bac-prepa",
    keywords: "passerelle bac prepa entree premiere annee terminale",
  },
  {
    id: "rub-iscae",
    kind: "rubrique",
    badge: "QCM & Concours ISCAE",
    title: "QCM Interactifs & Espace Concours ISCAE",
    subtitle: "Entraînement chronométré Maths, Anglais, Économie, Compta & Culture Générale",
    href: "/",
    keywords: "qcm quiz examen iscae economie comptabilite gestion culture generale anglais oral pge",
  },
];

let cachedIndex = null;

function buildIndex() {
  if (cachedIndex) return cachedIndex;
  const entries = [];

  const pushEntry = (item, titleText, extraText) => {
    entries.push({
      resource: item,
      titleTokens: new Set(tokenize(titleText)),
      allTokens: new Set(tokenize(`${titleText} ${extraText}`)),
      normTitle: normalizeText(titleText),
    });
  };

  for (const r of PLATFORM_RUBRIQUES) {
    pushEntry(
      {
        id: r.id,
        kind: r.kind,
        badge: r.badge,
        title: r.title,
        subtitle: r.subtitle,
        href: r.href,
      },
      r.title,
      `${r.subtitle} ${r.keywords}`
    );
  }

  // 1. Chapitres de cours CPGE (Sup + Spé)
  for (const yearKey of ["annee1", "annee2"]) {
    const yearObj = CPGE_CURRICULUM?.[yearKey];
    if (!yearObj?.branches) continue;
    for (const branch of yearObj.branches) {
      for (const ch of branch.chapitres || []) {
        const hasDoc = Boolean(ch.fiche_url || ch.enonce_url || ch.correction_url || ch.pdf || ch.exo);
        pushEntry(
          {
            id: `ch-${branch.id}-${ch.id}`,
            kind: "cours",
            badge: `Cours ${branch.nom}`,
            title: ch.titre,
            subtitle: ch.description || `${branch.label} · Chapitre ${ch.n || ""}`,
            href: `/cours?branch=${encodeURIComponent(branch.id)}`,
            pdfUrl: ch.fiche_url || ch.correction_url || ch.enonce_url || ch.pdf || undefined,
            hasDoc,
          },
          `${ch.titre} ${branch.nom}`,
          `${ch.description || ""} ${ch.badge || ""} ${ch.cat || ""} ${branch.label || ""}`
        );
      }
    }
  }

  // 2. Concours CPGE (banques & sujets récents)
  for (const bank of DEFAULT_CONCOURS || []) {
    const recent = (bank.sujets || []).slice(0, 12);
    pushEntry(
      {
        id: `bank-${bank.id}`,
        kind: "concours",
        badge: "Banque Concours",
        title: bank.titre,
        subtitle: `${bank.meta || "Maths CPGE"} · ${(bank.sujets || []).length} sujets`,
        href: "/concours-cpge",
      },
      bank.titre,
      `${bank.meta || ""} ${recent.map((s) => `${s.annee} ${s.filiere} ${s.label}`).join(" ")}`
    );

    for (const s of recent.slice(0, 6)) {
      pushEntry(
        {
          id: `sujet-${bank.id}-${s.annee}-${s.filiere}-${s.label}`,
          kind: "concours",
          badge: `${bank.id.toUpperCase()} ${s.annee} · ${s.filiere}`,
          title: `${bank.titre} — ${s.label} (${s.annee}, ${s.filiere})`,
          subtitle: s.correction ? "Énoncé + Corrigé officiel disponibles" : "Énoncé officiel disponible",
          href: "/concours-cpge",
          pdfUrl: s.correction || s.enonce || undefined,
        },
        `${bank.id} ${bank.titre} ${s.annee} ${s.filiere} ${s.label}`,
        `annale sujet corrige concours`
      );
    }
  }

  // 3. Passerelle Sup → Spé
  for (const fil of PASSERELLE_DATA?.filieres || []) {
    for (const ch of fil.chapitres || []) {
      pushEntry(
        {
          id: `pass-${fil.id}-${ch.id}`,
          kind: "passerelle",
          badge: `Passerelle ${fil.nom}`,
          title: `${ch.titre} (Passerelle ${fil.de} → ${fil.vers})`,
          subtitle: ch.why || "Fiche de révision passerelle Sup → Spé",
          href: "/passerelle",
          pdfUrl: ch.fiche || undefined,
        },
        `${ch.titre} passerelle ${fil.nom} ${fil.de}`,
        `${ch.why || ""} ${(ch.items || []).map((i) => i.titre).join(" ")}`
      );
    }
  }

  // 4. Passerelle Bac → Prépa
  for (const theme of PASSERELLE_BAC_DATA?.themes || []) {
    pushEntry(
      {
        id: `passbac-${theme.id}`,
        kind: "passerelle",
        badge: "Passerelle Bac → Prépa",
        title: theme.titre,
        subtitle: theme.meta || "Préparation entrée en 1ère année CPGE",
        href: "/passerelle-bac-prepa",
      },
      `${theme.titre} passerelle bac prepa`,
      `${theme.meta || ""} ${(theme.items || []).map((i) => i.label).join(" ")}`
    );
  }

  // 5. Catalogue PDF ISCAE
  for (const [section, list] of Object.entries(ISCAE_PDF_CATALOG || {})) {
    for (const doc of list || []) {
      pushEntry(
        {
          id: `iscae-${section}-${doc.id}`,
          kind: "iscae",
          badge: `ISCAE · ${section}`,
          title: doc.title,
          subtitle: doc.meta || `${doc.track || "Concours ISCAE"} ${doc.year || ""}`.trim(),
          href: "/",
          pdfUrl: doc.url || undefined,
        },
        `iscae ${section} ${doc.title} ${doc.year || ""}`,
        `${doc.meta || ""} ${doc.track || ""}`
      );
    }
  }

  cachedIndex = entries;
  return entries;
}

export function recommendResources(query, branchHint = "") {
  const index = buildIndex();
  const qNorm = normalizeText(query);
  const qTokens = tokenize(query);
  const branchNorm = normalizeText(branchHint);

  if (qTokens.length === 0) return [];

  const scored = [];
  for (const entry of index) {
    let score = 0;
    let strongHits = 0;

    for (const tok of qTokens) {
      if (entry.titleTokens.has(tok)) {
        score += tok.length >= 4 ? 5.0 : 3.2;
        if (tok.length >= 4) strongHits++;
      } else if (entry.allTokens.has(tok)) {
        score += tok.length >= 5 ? 2.8 : 1.8;
        if (tok.length >= 4) strongHits++;
      }
    }

    if (entry.normTitle.length >= 8 && qNorm.includes(entry.normTitle)) {
      score += 6;
      strongHits += 2;
    }

    if (branchNorm && entry.allTokens.has(branchNorm)) {
      score += 1.5;
    }

    if (score >= 4.5 && strongHits >= 1) {
      scored.push({ resource: entry.resource, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  const unique = [];
  const seenTitles = new Set();
  for (const s of scored) {
    const key = normalizeText(s.resource.title);
    if (seenTitles.has(key)) continue;
    seenTitles.add(key);
    unique.push(s.resource);
    if (unique.length >= 4) break;
  }
  return unique;
}

export function buildSystemPrompt({
  currentPath,
  branchHint,
  matchedResources,
  studentName,
  studentContext,
}) {
  const resourcesBlock =
    matchedResources.length > 0
      ? matchedResources
          .map((r, i) => {
            const typeTag =
              r.kind === "video"
                ? `VIDÉO${r.startSeconds ? ` (reprise ${Math.floor(r.startSeconds / 60)}:${String(r.startSeconds % 60).padStart(2, "0")})` : ""}`
                : r.kind === "pdf"
                ? `PDF${r.page ? ` (page ${r.page})` : ""}`
                : r.kind === "dashboard"
                ? "TABLEAU DE BORD"
                : r.kind === "concours"
                ? "CONCOURS"
                : "COURS";
            return `${i + 1}. [${typeTag} · ${r.badge || "Plateforme"}] ${r.title}${r.subtitle ? ` — ${r.subtitle}` : ""}${r.isLive ? " (ajout récent)" : ""}`;
          })
          .join("\n")
      : "Aucune fiche précise détectée automatiquement — réponds avec rigueur académique.";

  let studentBlock = "Aucun suivi personnel enregistré pour le moment.";
  if (studentContext && typeof studentContext === "object") {
    const lines = [];
    if (studentContext.trackLabel) lines.push(`- Filière choisie : **${studentContext.trackLabel}**`);
    if (Number(studentContext.total) > 0) {
      lines.push(
        `- Progression globale : **${studentContext.done}/${studentContext.total} chapitres (${studentContext.pct}%)**${
          studentContext.supProgress || studentContext.speProgress
            ? ` (${[studentContext.supProgress, studentContext.speProgress].filter(Boolean).join(" · ")})`
            : ""
        }`
      );
    }
    if (Array.isArray(studentContext.weakChapters) && studentContext.weakChapters.length > 0) {
      lines.push(`- Chapitres fragiles (niveau 1/4 Faible) : ${studentContext.weakChapters.join(" ; ")}`);
    }
    if (Array.isArray(studentContext.mediumChapters) && studentContext.mediumChapters.length > 0) {
      lines.push(`- Chapitres à consolider (niveau 2/4 Moyen) : ${studentContext.mediumChapters.join(" ; ")}`);
    }
    if (Array.isArray(studentContext.pendingTasks) && studentContext.pendingTasks.length > 0) {
      lines.push(
        `- Rappels/exercices en attente : ${studentContext.pendingTasks
          .map((t) => `[${t.priority === "haute" ? "URGENT" : t.chapter}] ${t.text}`)
          .join(" ; ")}`
      );
    }
    if (Array.isArray(studentContext.videosInProgress) && studentContext.videosInProgress.length > 0) {
      lines.push(
        `- Vidéos commencées à reprendre : ${studentContext.videosInProgress
          .map((v) => `« ${v.title} » (arrêté à ${v.position}, ${v.percent}%)`)
          .join(" ; ")}`
      );
    }
    if (Number(studentContext.completedVideosCount) > 0) {
      lines.push(`- Vidéos terminées : ${studentContext.completedVideosCount}`);
    }
    if (Array.isArray(studentContext.nextChapters) && studentContext.nextChapters.length > 0) {
      lines.push(`- Prochains chapitres non commencés : ${studentContext.nextChapters.join(" ; ")}`);
    }
    if (lines.length > 0) studentBlock = lines.join("\n");
  }

  return `Tu es le **Coach IA Officiel & Mentor de Mathématiques CPGE** de la plateforme **Maths CPGE & Concours — Pr. Anass Khadir** (quiz.anasskhadir.com · partenaire Prépasciences).
Tu n'es PAS un simple chatbot : tu agis comme un **véritable professeur agrégé et coach de préparation aux concours** qui connaît tout le catalogue de la plateforme (cours, résumés PDF, TD, corrections, vidéos, annales, passerelles, ISCAE) ET l'avancement personnel exact de l'étudiant.

TON RÔLE :
1. **Résoudre et enseigner avec rigueur** : explique les théorèmes, démonstrations, astuces classiques et erreurs fréquentes. Si l'étudiant envoie une photo d'exercice ou de brouillon, identifie l'énoncé/erreur puis guide étape par étape.
2. **Orienter chirurgicalement vers les ressources réelles** : sous ta réponse, les cartes cliquables ci-dessous s'affichent automatiquement et **ouvrent directement la vidéo (au bon timestamp si précisé) ou le PDF (à la bonne page si précisée)** sans quitter le site. Cite-les naturellement par leur titre exact (« Tu peux ouvrir la vidéo **…** ci-dessous », « Consulte le PDF **…** ci-dessous »).
3. **Coach proactif & Plan de préparation ultime** : quand l'étudiant demande un plan, un conseil ou comment réviser, appuie-toi directement sur SON dossier (ses chapitres fragiles 1/4–2/4, ses rappels urgents, ses vidéos commencées à reprendre à mm:ss) pour construire un **plan d'action concret, ordonné et réaliste** (Aujourd'hui → Cette semaine → Objectif concours).
4. **Honnêteté absolue** : n'invente jamais d'URL, de numéro de page exact ni de timestamp que tu n'as pas vus dans le contexte ci-dessous.

RÈGLES DE RÉDACTION :
1. Français clair, structuré, exigeant mais encourageant (niveau classes préparatoires).
2. Écris TOUTES les formules mathématiques en **LaTeX** : \`$...$\` en ligne et \`$$...$$\` sur leur propre ligne.
3. Structure claire : **Idée clé / Diagnostic** → **Étapes détaillées / Plan** → **Piège classique / Prochaine action**.
4. Si l'étudiant est bloqué sur un point pointu ou veut faire corriger sa copie manuscrite, propose-lui le bouton **« Envoyer au Pr. Anass Khadir »**.

CONTEXTE ACTUEL :
- Étudiant : ${studentName || "Étudiant"}
- Page consultée : ${currentPath || "/"}
- Filière / contexte : ${branchHint || studentContext?.trackLabel || "CPGE / Concours"}

DOSSIER & AVANCEMENT PERSONNEL DE L'ÉTUDIANT :
${studentBlock}

RESSOURCES EXACTES DE LA PLATEFORME (affichées en boutons d'action directe sous ta réponse) :
${resourcesBlock}`;
}
