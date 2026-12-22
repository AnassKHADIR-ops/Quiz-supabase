import { CPGE_CURRICULUM } from "../data/coursesBranchesData.js";
import { DEFAULT_CONCOURS } from "../data/concoursData.js";
import { PASSERELLE_DATA } from "../data/passerelleData.js";
import { PASSERELLE_BAC_DATA } from "../data/passerelleBacData.js";
import { ISCAE_PDF_CATALOG } from "../data/iscae/iscaePdfCatalog.js";
import PROGRAMMES_DATA from "../data/programmesOfficielsData.js";
import { getVideoKey } from "../utils/videoKey.js";

const STOPWORDS = new Set([
  "le", "la", "les", "un", "une", "des", "du", "de", "d", "au", "aux", "et", "ou",
  "en", "dans", "sur", "pour", "par", "avec", "sans", "sous", "vers", "chez",
  "je", "tu", "il", "elle", "on", "nous", "vous", "ils", "elles", "mon", "ma", "mes",
  "ton", "ta", "tes", "son", "sa", "ses", "ce", "cet", "cette", "ces", "qui", "que",
  "quoi", "dont", "est", "sont", "etre", "avoir", "faire", "peux", "peut", "veux",
  "svp", "stp", "bonjour", "salut", "merci", "aide", "aider", "moi", "explique",
  "expliquer", "comment", "pourquoi", "quand", "quel", "quelle", "quels", "quelles",
  "ouvre", "ouvrir", "montre", "montrer", "donne", "donner", "trouve", "trouver",
  "cours", "exercice", "exercices", "question", "probleme", "chapitre", "maths", "math",
  "video", "videos", "pdf", "page", "partie", "minute", "seconde",
]);

// Synonymes intelligents spécifiques aux CPGE Maths
const MATH_SYNONYMS = {
  diag: ["reduction", "diagonalisation", "diagonalisable", "valeurs", "propres"],
  diagonalisation: ["reduction", "valeurs", "propres", "endomorphisme"],
  evn: ["topologie", "norme", "espaces", "normes", "compact"],
  topologie: ["evn", "normes", "ouvert", "ferme", "compact", "connexe"],
  dl: ["developpement", "limite", "developpements", "limites", "asymptotique", "taylor"],
  edl: ["equations", "differentielles", "differentielle", "equadiff"],
  equadiff: ["equations", "differentielles", "lineaires"],
  va: ["variables", "aleatoires", "probabilite", "probabilites", "loi"],
  proba: ["probabilite", "probabilites", "aleatoire", "denombrement"],
  hilbert: ["prehilbertien", "euclidien", "orthogonal", "scalaire"],
  euclidien: ["prehilbertien", "orthogonal", "autoadjoint", "symetrique", "isometrie"],
  integral: ["integration", "integrale", "integrales", "segment", "generalisee"],
  integrale: ["integration", "integrales", "parametre", "generalisee"],
  serie: ["series", "convergence", "sommable", "entiere"],
  entieres: ["series", "entiere", "rayon", "convergence"],
  matrice: ["matrices", "matriciel", "determinant", "systeme"],
  polynome: ["polynomes", "fractions", "rationnelles", "irreductible"],
  reel: ["reels", "borne", "sup"],
  suite: ["suites", "convergence", "recurrente"],
  exo: ["td", "exercices", "serie"],
  corrige: ["correction", "solution", "pdf"],
};

function norm(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function tokenize(str) {
  const base = norm(str)
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOPWORDS.has(w));
  const out = new Set(base);
  for (const tok of base) {
    const syns = MATH_SYNONYMS[tok];
    if (syns) {
      for (const s of syns) out.add(s);
    }
  }
  return Array.from(out);
}

function safeReadJson(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function isValidUrl(url) {
  if (typeof url !== "string") return false;
  const s = url.trim();
  return /^https?:\/\//i.test(s) || s.startsWith("/");
}

/**
 * Extracts explicit PDF page hint (e.g. "page 4", "p. 12", "p12") from a user query.
 */
export function extractRequestedPage(query) {
  const m = String(query || "").match(/\b(?:page|p\.?)\s*(\d{1,4})\b/i);
  if (!m) return null;
  const n = Number(m[1]);
  return Number.isInteger(n) && n >= 1 && n <= 1500 ? n : null;
}

/**
 * Extracts explicit timestamp hint (e.g. "12:30", "1:04:15", "à 5 min") from a user query.
 */
export function extractRequestedTimestamp(query) {
  const str = String(query || "");
  const hms = str.match(/\b(\d{1,2}):([0-5]\d):([0-5]\d)\b/);
  if (hms) {
    return Number(hms[1]) * 3600 + Number(hms[2]) * 60 + Number(hms[3]);
  }
  const ms = str.match(/\b(\d{1,3}):([0-5]\d)\b/);
  if (ms) {
    return Number(ms[1]) * 60 + Number(ms[2]);
  }
  const minOnly = str.match(/\b(?:a|à|vers|minute|min)\s*(\d{1,3})\s*(?:min|minutes|m)\b/i);
  if (minOnly) {
    return Number(minOnly[1]) * 60;
  }
  return null;
}

/**
 * Builds the COMPLETE live platform index by merging:
 * - Static data (`CPGE_CURRICULUM`, `DEFAULT_CONCOURS`, `PASSERELLE_*`, `ISCAE_PDF_CATALOG`, `PROGRAMMES_OFFICIELS`)
 * - Live synced caches (`courses_live_curriculum`, `concours_live_data`, `passerelle_live_data`, `passerelle_bac_live_data`)
 */
export function buildLiveCatalogEntries() {
  const entries = [];
  const seenIds = new Set();

  const add = (resource, titleText, extraText = "", isLive = false) => {
    if (!resource?.id || seenIds.has(resource.id)) return;
    seenIds.add(resource.id);
    const baseTokens = norm(titleText)
      .split(/\s+/)
      .filter((w) => w.length >= 2 && !STOPWORDS.has(w));
    entries.push({
      resource: { ...resource, isLive: Boolean(isLive) },
      titleTokens: new Set(baseTokens),
      allTokens: new Set(tokenize(`${titleText} ${extraText}`)),
      normTitle: norm(titleText),
      isLive: Boolean(isLive),
    });
  };

  // Helper to index a curriculum object (static or live WordPress)
  const indexCurriculum = (curriculum, isLive) => {
    if (!curriculum || typeof curriculum !== "object") return;
    for (const [yearKey, yearNum] of [["annee1", 1], ["annee2", 2]]) {
      const branches = curriculum?.[yearKey]?.branches;
      if (!Array.isArray(branches)) continue;
      for (const branch of branches) {
        if (!branch?.id) continue;
        const brHref = `/cours?annee=${yearNum}&branche=${encodeURIComponent(branch.id)}`;
        for (const ch of branch.chapitres || []) {
          if (!ch?.titre) continue;
          const chKey = `${branch.id}-${ch.id || ch.n || norm(ch.titre).slice(0, 24)}`;
          const baseTitle = ch.titre;
          const brLabel = branch.nom || branch.id.toUpperCase();

          // Chapter card
          add(
            {
              id: `ch-${chKey}`,
              kind: "chapter",
              badge: `Cours ${brLabel}`,
              title: baseTitle,
              subtitle: ch.description || `${branch.label || brLabel} · Chapitre ${ch.n || ""}`.trim(),
              href: brHref,
              branchId: branch.id,
              yearNum,
              pdfUrl: isValidUrl(ch.fiche_url || ch.pdf) ? (ch.fiche_url || ch.pdf) : undefined,
              docType: "cours",
            },
            `${baseTitle} ${brLabel}`,
            `${ch.description || ""} ${ch.cat || ""} ${ch.badge || ""} ${branch.label || ""}`,
            isLive
          );

          // Direct PDFs on chapter
          if (isValidUrl(ch.fiche_url || ch.pdf)) {
            add(
              {
                id: `pdf-cours-${chKey}`,
                kind: "pdf",
                badge: `PDF Cours · ${brLabel}`,
                title: `Cours PDF — ${baseTitle}`,
                subtitle: `Fiche & cours complet (${brLabel})`,
                href: brHref,
                pdfUrl: ch.fiche_url || ch.pdf,
                docType: "cours",
                branchId: branch.id,
              },
              `cours pdf fiche resume ${baseTitle} ${brLabel}`,
              `${ch.cat || ""} ${ch.description || ""}`,
              isLive
            );
          }
          if (isValidUrl(ch.enonce_url || ch.exo)) {
            add(
              {
                id: `pdf-exo-${chKey}`,
                kind: "pdf",
                badge: `TD / Exo · ${brLabel}`,
                title: `Exercices TD — ${baseTitle}`,
                subtitle: `Série d'exercices (${brLabel})`,
                href: brHref,
                pdfUrl: ch.enonce_url || ch.exo,
                docType: "exo",
                branchId: branch.id,
              },
              `td exercices enonce serie ${baseTitle} ${brLabel}`,
              `${ch.cat || ""}`,
              isLive
            );
          }
          if (isValidUrl(ch.correction_url || ch.corr)) {
            add(
              {
                id: `pdf-corr-${chKey}`,
                kind: "pdf",
                badge: `Corrigé PDF · ${brLabel}`,
                title: `Correction PDF — ${baseTitle}`,
                subtitle: `Corrigé détaillé (${brLabel})`,
                href: brHref,
                pdfUrl: ch.correction_url || ch.corr,
                docType: "corr",
                branchId: branch.id,
              },
              `correction corrige solution ${baseTitle} ${brLabel}`,
              `${ch.cat || ""}`,
              isLive
            );
          }

          // Direct chapter-level video_url
          if (isValidUrl(ch.video_url || ch.video)) {
            add(
              {
                id: `ch-vid-${chKey}`,
                kind: "video",
                badge: `Vidéo · ${brLabel}`,
                title: `Vidéo de cours — ${baseTitle}`,
                subtitle: `${brLabel} · Replay du chapitre`,
                href: brHref,
                videoUrl: ch.video_url || ch.video,
                videoKey: getVideoKey(ch.video_url || ch.video),
                branchId: branch.id,
                chapterKey: chKey,
              },
              `video cours replay ${baseTitle} ${brLabel}`,
              `${ch.cat || ""} ${ch.description || ""}`,
              isLive
            );
          }

          // `fiches: [{ t, sous, u }]`
          const fiches = Array.isArray(ch.fiches) ? ch.fiches : [];
          fiches.forEach((f, fi) => {
            if (!f || typeof f !== "object") return;
            const fUrl = f.u || f.url || f.pdf;
            if (!isValidUrl(fUrl)) return;
            const fTitle = f.t || f.titre || `Fiche ${fi + 1}`;
            add(
              {
                id: `fiche-${chKey}-${fi}`,
                kind: "pdf",
                badge: `Fiche · ${brLabel}`,
                title: `${fTitle} — ${baseTitle}`,
                subtitle: f.sous || `Fiche de résumé (${brLabel})`,
                href: brHref,
                pdfUrl: fUrl,
                docType: "fiche",
                branchId: branch.id,
              },
              `fiche resume pdf ${fTitle} ${baseTitle} ${brLabel}`,
              `${f.sous || ""} ${ch.cat || ""}`,
              isLive
            );
          });

          // `videos: [{ t, sous, y | u | url | v }]`
          const chVideos = Array.isArray(ch.videos) ? ch.videos : [];
          chVideos.forEach((vv, vi) => {
            if (!vv || typeof vv !== "object") return;
            const vUrl = vv.y || vv.v || vv.video || vv.video_url || vv.url || vv.u;
            if (!isValidUrl(vUrl)) return;
            const vTitle = vv.t || vv.label || vv.titre || `Vidéo ${vi + 1}`;
            add(
              {
                id: `chv-${chKey}-${vi}`,
                kind: "video",
                badge: `Vidéo · ${brLabel}`,
                title: `${vTitle} — ${baseTitle}`,
                subtitle: vv.sous || `Replay vidéo (${brLabel})`,
                href: brHref,
                videoUrl: vUrl,
                videoKey: getVideoKey(vUrl),
                branchId: branch.id,
                chapterKey: chKey,
              },
              `video replay ${vTitle} ${baseTitle} ${brLabel}`,
              `${vv.sous || ""} ${ch.cat || ""}`,
              isLive
            );
          });

          // Individual sessions / videos inside chapter (`t`, `sous`, `u`, `v`, `y`, `pdf`, `video`, `videos[]`)
          const seances = Array.isArray(ch.seances) ? ch.seances : [];
          seances.forEach((s, si) => {
            if (!s || typeof s !== "object") return;
            const sTitle = s.t || s.titre || `Séance ${si + 1}`;
            const sDesc = s.sous || s.description || "";
            const vids = [];
            const directVid = s.video || s.video_url || s.v || s.y;
            if (isValidUrl(directVid)) {
              vids.push({ url: directVid, label: sTitle });
            }
            if (Array.isArray(s.videos)) {
              s.videos.forEach((vv, vi) => {
                const u = typeof vv === "string" ? vv : vv?.y || vv?.v || vv?.url || vv?.video;
                if (isValidUrl(u)) {
                  vids.push({ url: u, label: vv?.label || vv?.t || `${sTitle} · Partie ${vi + 1}` });
                }
              });
            }
            vids.forEach((v, vi) => {
              add(
                {
                  id: `vid-${chKey}-${si}-${vi}`,
                  kind: "video",
                  badge: `Vidéo · ${brLabel}`,
                  title: v.label,
                  subtitle: `${baseTitle}${sDesc ? ` · ${sDesc}` : ""}`,
                  href: brHref,
                  videoUrl: v.url,
                  videoKey: getVideoKey(v.url),
                  branchId: branch.id,
                  chapterKey: chKey,
                },
                `${v.label} ${baseTitle} ${brLabel}`,
                `video replay seance explication ${sDesc} ${ch.cat || ""}`,
                isLive
              );
            });

            // Session PDFs (`u` | `pdf` | `url` | `support`)
            const sPdf = s.pdf || s.u || s.url || s.support;
            if (isValidUrl(sPdf)) {
              add(
                {
                  id: `spdf-${chKey}-${si}`,
                  kind: "pdf",
                  badge: `Support PDF · ${brLabel}`,
                  title: `${sTitle} — ${baseTitle}`,
                  subtitle: sDesc || `Support de séance (${brLabel})`,
                  href: brHref,
                  pdfUrl: sPdf,
                  docType: "cours",
                  branchId: branch.id,
                },
                `${sTitle} ${baseTitle} ${brLabel}`,
                `support pdf polycopie fiche ${sDesc}`,
                isLive
              );
            }
          });

          // Individual TDs
          const tds = Array.isArray(ch.td) ? ch.td : Array.isArray(ch.tds) ? ch.tds : [];
          tds.forEach((td, ti) => {
            if (!td || typeof td !== "object") return;
            const tdTitle = td.t || td.titre || `TD ${ti + 1}`;
            const enonce = td.enonce || td.pdf || td.url;
            const corr = td.correction || td.corr;
            if (isValidUrl(enonce)) {
              add(
                {
                  id: `td-en-${chKey}-${ti}`,
                  kind: "pdf",
                  badge: `TD · ${brLabel}`,
                  title: `${tdTitle} — ${baseTitle}`,
                  subtitle: `Énoncé d'exercices (${brLabel})`,
                  href: brHref,
                  pdfUrl: enonce,
                  docType: "exo",
                  branchId: branch.id,
                },
                `td exercice enonce ${tdTitle} ${baseTitle} ${brLabel}`,
                `${td.sous || ""}`,
                isLive
              );
            }
            if (isValidUrl(corr)) {
              add(
                {
                  id: `td-corr-${chKey}-${ti}`,
                  kind: "pdf",
                  badge: `Corrigé TD · ${brLabel}`,
                  title: `Corrigé ${tdTitle} — ${baseTitle}`,
                  subtitle: `Correction détaillée (${brLabel})`,
                  href: brHref,
                  pdfUrl: corr,
                  docType: "corr",
                  branchId: branch.id,
                },
                `corrige correction solution td ${tdTitle} ${baseTitle} ${brLabel}`,
                `${td.sous || ""}`,
                isLive
              );
            }
            if (isValidUrl(td.video || td.video_url)) {
              add(
                {
                  id: `td-vid-${chKey}-${ti}`,
                  kind: "video",
                  badge: `Vidéo TD · ${brLabel}`,
                  title: `Correction vidéo : ${tdTitle} (${baseTitle})`,
                  subtitle: `${brLabel} · Explication guidée`,
                  href: brHref,
                  videoUrl: td.video || td.video_url,
                  videoKey: getVideoKey(td.video || td.video_url),
                  branchId: branch.id,
                  chapterKey: chKey,
                },
                `video correction td ${tdTitle} ${baseTitle} ${brLabel}`,
                `${td.sous || ""}`,
                isLive
              );
            }
          });
        }
      }
    }
  };

  // Live synced WordPress curriculum FIRST (takes priority on newly added resources!)
  const liveCurriculum = safeReadJson("courses_live_curriculum");
  if (liveCurriculum) indexCurriculum(liveCurriculum, true);
  indexCurriculum(CPGE_CURRICULUM, false);

  // Live Concours + Static Concours
  const indexConcours = (list, isLive) => {
    if (!Array.isArray(list)) return;
    for (const bank of list) {
      if (!bank?.id) continue;
      for (const s of (bank.sujets || []).slice(0, 20)) {
        const sTitle = `${bank.titre} — ${s.label} (${s.annee || ""} ${s.filiere || ""})`.trim();
        if (isValidUrl(s.video)) {
          add(
            {
              id: `conc-vid-${bank.id}-${s.annee}-${s.filiere}-${s.label}`,
              kind: "video",
              badge: `Vidéo Concours · ${s.filiere || bank.id.toUpperCase()}`,
              title: `Vidéo solution : ${sTitle}`,
              subtitle: "Correction vidéo de sujet de concours",
              href: "/concours-cpge",
              videoUrl: s.video,
              videoKey: getVideoKey(s.video),
              branchId: String(s.filiere || "").toLowerCase(),
            },
            `concours video solution ${sTitle} ${bank.id}`,
            `annale sujet corrige ${s.annee || ""} ${s.filiere || ""}`,
            isLive
          );
        }
        if (isValidUrl(s.correction || s.enonce)) {
          add(
            {
              id: `conc-pdf-${bank.id}-${s.annee}-${s.filiere}-${s.label}`,
              kind: "pdf",
              badge: `${bank.id.toUpperCase()} ${s.annee || ""} · ${s.filiere || ""}`.trim(),
              title: sTitle,
              subtitle: s.correction ? "Énoncé + Corrigé officiel" : "Énoncé officiel",
              href: "/concours-cpge",
              pdfUrl: s.correction || s.enonce,
              docType: s.correction ? "corr" : "enonce",
            },
            `concours annale ${sTitle} ${bank.id}`,
            `sujet corrige epreuve ${s.annee || ""} ${s.filiere || ""}`,
            isLive
          );
        }
      }
    }
  };
  const liveConcours = safeReadJson("concours_live_data");
  if (liveConcours) indexConcours(Array.isArray(liveConcours) ? liveConcours : liveConcours?.concours, true);
  indexConcours(DEFAULT_CONCOURS, false);

  // Passerelle Sup -> Spé (live + static)
  const indexPasserelle = (data, isLive) => {
    const filieres = Array.isArray(data) ? data : data?.filieres;
    if (!Array.isArray(filieres)) return;
    for (const fil of filieres) {
      for (const ch of fil.chapitres || []) {
        if (isValidUrl(ch.fiche)) {
          add(
            {
              id: `pass-pdf-${fil.id}-${ch.id}`,
              kind: "pdf",
              badge: `Passerelle ${fil.nom || ""}`.trim(),
              title: `${ch.titre} (${fil.de} → ${fil.vers})`,
              subtitle: ch.why || "Fiche Passerelle Sup → Spé",
              href: "/passerelle",
              pdfUrl: ch.fiche,
              docType: "fiche",
            },
            `passerelle sup spe ${ch.titre} ${fil.nom || ""}`,
            `${ch.why || ""}`,
            isLive
          );
        }
      }
    }
  };
  const livePass = safeReadJson("passerelle_live_data");
  if (livePass) indexPasserelle(livePass, true);
  indexPasserelle(PASSERELLE_DATA, false);

  // Passerelle Bac -> Prépa (live + static)
  const indexPassBac = (data, isLive) => {
    const themes = data?.themes || data?.categories;
    if (!Array.isArray(themes)) return;
    for (const theme of themes) {
      for (const item of theme.items || []) {
        if (Array.isArray(item.video)) {
          item.video.forEach((vUrl, vi) => {
            if (!isValidUrl(vUrl)) return;
            add(
              {
                id: `pbac-vid-${theme.id}-${norm(item.label).slice(0, 20)}-${vi}`,
                kind: "video",
                badge: "Passerelle Bac → Prépa",
                title: `Vidéo : ${item.label} · Partie ${vi + 1}`,
                subtitle: theme.titre || "Préparation entrée en 1re année",
                href: "/passerelle-bac-prepa",
                videoUrl: vUrl,
                videoKey: getVideoKey(vUrl),
              },
              `passerelle bac prepa video ${item.label} ${theme.titre || ""}`,
              "entree premiere annee",
              isLive
            );
          });
        } else if (isValidUrl(item.video)) {
          add(
            {
              id: `pbac-vid-${theme.id}-${norm(item.label).slice(0, 20)}`,
              kind: "video",
              badge: "Passerelle Bac → Prépa",
              title: `Vidéo : ${item.label}`,
              subtitle: theme.titre || "Préparation entrée en 1re année",
              href: "/passerelle-bac-prepa",
              videoUrl: item.video,
              videoKey: getVideoKey(item.video),
            },
            `passerelle bac prepa video ${item.label} ${theme.titre || ""}`,
            "entree premiere annee",
            isLive
          );
        }
        if (isValidUrl(item.correction || item.enonce)) {
          add(
            {
              id: `pbac-pdf-${theme.id}-${norm(item.label).slice(0, 20)}`,
              kind: "pdf",
              badge: "Passerelle Bac → Prépa",
              title: `${item.label}`,
              subtitle: theme.titre || "Fiche Bac → Prépa",
              href: "/passerelle-bac-prepa",
              pdfUrl: item.correction || item.enonce,
              docType: item.correction ? "corr" : "exo",
            },
            `passerelle bac prepa ${item.label} ${theme.titre || ""}`,
            "entree premiere annee",
            isLive
          );
        }
      }
    }
  };
  const livePassBac = safeReadJson("passerelle_bac_live_data");
  if (livePassBac) indexPassBac(livePassBac, true);
  indexPassBac(PASSERELLE_BAC_DATA, false);

  // Official Programme sections (gives the AI deep awareness of Moroccan CPGE syllabus)
  for (const [brId, prog] of Object.entries(PROGRAMMES_DATA || {})) {
    for (const sec of prog.sections || []) {
      const yearNum = ["mpsi", "pcsi", "tsi1", "ecs1", "ect1"].includes(brId) ? 1 : 2;
      add(
        {
          id: `prog-${brId}-${sec.id}`,
          kind: "chapter",
          badge: `Programme ${brId.toUpperCase()}`,
          title: sec.titre,
          subtitle: sec.resume
            ? sec.resume.slice(0, 120)
            : `Programme officiel ${brId.toUpperCase()}`,
          href: `/mon-suivi`,
          branchId: brId,
          yearNum,
        },
        `programme officiel ${sec.titre} ${brId}`,
        `${(sec.keywords || []).join(" ")} ${(sec.parties || []).map((p) => p.titre).join(" ")}`,
        false
      );
    }
  }

  // ISCAE PDFs
  for (const [section, list] of Object.entries(ISCAE_PDF_CATALOG || {})) {
    for (const doc of list || []) {
      if (!isValidUrl(doc.url)) continue;
      add(
        {
          id: `iscae-${section}-${doc.id}`,
          kind: "pdf",
          badge: `ISCAE · ${section}`,
          title: doc.title,
          subtitle: doc.meta || `${doc.track || "Concours ISCAE"} ${doc.year || ""}`.trim(),
          href: "/",
          pdfUrl: doc.url,
          docType: "sujet",
        },
        `iscae ${section} ${doc.title} ${doc.year || ""}`,
        `${doc.meta || ""} ${doc.track || ""}`,
        false
      );
    }
  }

  // Core platform dashboard shortcut
  add(
    {
      id: "nav-mon-suivi",
      kind: "dashboard",
      badge: "Tableau de bord",
      title: "Mon suivi & Programme Sup/Spé",
      subtitle: "Coche tes chapitres, suis tes aiguilles de maîtrise et tes rappels",
      href: "/mon-suivi",
    },
    "mon suivi tableau de bord progression planning plan revision avancement rappels",
    "aiguille maitrise checklist programme",
    false
  );

  return entries;
}

/**
 * Searches the live platform catalog with CPGE maths synonyms, branch priority,
 * live-sync preference, and automatic PDF page / video timestamp attachment.
 */
export function searchLiveCatalog(query, branchHint = "", limit = 6) {
  const entries = buildLiveCatalogEntries();
  const qNorm = norm(query);
  const qTokens = tokenize(query);
  const branchNorm = norm(branchHint);
  const requestedPage = extractRequestedPage(query);
  const requestedTs = extractRequestedTimestamp(query);
  const wantsVideo = /\b(video|vidéo|replay|regarder|ecouter|minute|seance|séance)\b/i.test(query);
  const wantsPdf = /\b(pdf|fiche|poly|polycopie|enonce|énoncé|corrige|corrigé|td|page|p\.\s*\d)\b/i.test(query);

  if (qTokens.length === 0) return [];

  const scored = [];
  for (const entry of entries) {
    let score = 0;
    let strongHits = 0;

    for (const tok of qTokens) {
      if (entry.titleTokens.has(tok)) {
        score += tok.length >= 4 ? 5.2 : 3.2;
        if (tok.length >= 4) strongHits += 1;
      } else if (entry.allTokens.has(tok)) {
        score += tok.length >= 5 ? 2.8 : 1.7;
        if (tok.length >= 4) strongHits += 1;
      }
    }

    if (entry.normTitle.length >= 8 && qNorm.includes(entry.normTitle)) {
      score += 7;
      strongHits += 2;
    }

    if (branchNorm && (norm(entry.resource.branchId) === branchNorm || entry.allTokens.has(branchNorm))) {
      score += 2.2;
    }

    // Boost exact modality requested by student
    if (wantsVideo && entry.resource.kind === "video") score += 4.2;
    if (wantsPdf && entry.resource.kind === "pdf") score += 3.5;

    // Slight boost for newly synced live resources
    if (entry.isLive) score += 1.4;

    if (score >= 4.2 && strongHits >= 1) {
      const resource = { ...entry.resource };
      if (requestedPage && resource.pdfUrl) resource.page = requestedPage;
      if (requestedTs !== null && resource.videoUrl) resource.startSeconds = requestedTs;
      scored.push({ resource, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  const picked = [];
  const seenKey = new Set();
  for (const item of scored) {
    const key = `${item.resource.kind}:${norm(item.resource.title)}`;
    if (seenKey.has(key)) continue;
    seenKey.add(key);
    picked.push(item.resource);
    if (picked.length >= limit) break;
  }

  return picked;
}

/**
 * Returns newly synced / featured live resources to display in the Coach Plan tab.
 */
export function getRecentLiveAdditions(branchId = "", limit = 5) {
  const entries = buildLiveCatalogEntries();
  const brNorm = norm(branchId);
  const live = entries
    .filter((e) => e.isLive && (e.resource.kind === "video" || e.resource.kind === "pdf"))
    .sort((a, b) => {
      const aMatch = brNorm && norm(a.resource.branchId) === brNorm ? 1 : 0;
      const bMatch = brNorm && norm(b.resource.branchId) === brNorm ? 1 : 0;
      return bMatch - aMatch;
    });
  return live.slice(0, limit).map((e) => e.resource);
}
