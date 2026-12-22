import PROGRAMMES_DATA from "../data/programmesOfficielsData.js";
import { stripAccents } from "./academicUtils.js";

/**
 * Les 5 filières CPGE marocaines (paire 1re année Sup / 2e année Spé).
 * Chaque filière est strictement isolée dans le tableau de bord étudiant.
 */
export const TRACKS = [
  {
    id: "mp",
    label: "MP",
    fullLabel: "MPSI / MP",
    subtitle: "Mathématiques, Physique et Sciences de l'Ingénieur",
    supBranchId: "mpsi",
    supLabel: "MPSI",
    speBranchId: "mp",
    speLabel: "MP",
    accent: "#1d4ed8",
  },
  {
    id: "psi",
    label: "PSI",
    fullLabel: "PCSI / PSI",
    subtitle: "Physique, Chimie et Sciences de l'Ingénieur",
    supBranchId: "pcsi",
    supLabel: "PCSI",
    speBranchId: "psi",
    speLabel: "PSI",
    accent: "#0284c7",
  },
  {
    id: "tsi",
    label: "TSI",
    fullLabel: "TSI 1 / TSI 2",
    subtitle: "Technologie et Sciences Industrielles",
    supBranchId: "tsi1",
    supLabel: "TSI 1",
    speBranchId: "tsi2",
    speLabel: "TSI 2",
    accent: "#4f46e5",
  },
  {
    id: "ecs",
    label: "ECS",
    fullLabel: "ECS 1 / ECS 2",
    subtitle: "Économique et Commerciale option Scientifique",
    supBranchId: "ecs1",
    supLabel: "ECS 1",
    speBranchId: "ecs2",
    speLabel: "ECS 2",
    accent: "#0f766e",
  },
  {
    id: "ect",
    label: "ECT",
    fullLabel: "ECT 1 / ECT 2",
    subtitle: "Économique et Commerciale option Technologique",
    supBranchId: "ect1",
    supLabel: "ECT 1",
    speBranchId: "ect2",
    speLabel: "ECT 2",
    accent: "#b45309",
  },
];

export const TRACK_BY_ID = Object.fromEntries(TRACKS.map((t) => [t.id, t]));

const SELECTED_TRACK_KEY_PREFIX = "ak_selected_track_v1:";

export function getSavedTrackId(userId) {
  try {
    const key = `${SELECTED_TRACK_KEY_PREFIX}${userId || "guest"}`;
    const val = localStorage.getItem(key);
    return val && TRACK_BY_ID[val] ? val : null;
  } catch {
    return null;
  }
}

export function saveTrackId(userId, trackId) {
  if (!trackId || !TRACK_BY_ID[trackId]) return;
  try {
    const key = `${SELECTED_TRACK_KEY_PREFIX}${userId || "guest"}`;
    localStorage.setItem(key, trackId);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Normalise le domaine d'un chapitre en catégories claires pour l'analyse.
 */
export function normalizeDomainKey(rawCat = "") {
  const k = stripAccents(String(rawCat || "")).toLowerCase().trim();
  if (k.includes("alg")) return "algebre";
  if (k.includes("geom") || k.includes("euclid")) return "algebre"; // cohérent avec le PDF officiel (Algèbre)
  if (k.includes("prob") || k.includes("stat") || k.includes("denombr")) return "probabilite";
  return "analyse";
}

export const DOMAIN_META = {
  algebre: { id: "algebre", label: "Algèbre", short: "Algèbre", color: "#dc2626" },
  analyse: { id: "analyse", label: "Analyse", short: "Analyse", color: "#2563eb" },
  probabilite: { id: "probabilite", label: "Probabilité", short: "Proba", color: "#15803d" },
};

/**
 * Construit la liste numérotée officielle d'une année (ex. MPSI ou MP),
 * groupée par période (1.1, 1.2, ..., 2.1, ...), en excluant tout élément hors programme.
 */
export function getStructuredBranchSections(branchId) {
  const prog = PROGRAMMES_DATA[String(branchId || "").toLowerCase()];
  if (!prog || !Array.isArray(prog.sections)) return [];

  const periodBuckets = new Map();
  let periodCounter = 0;

  return prog.sections
    .filter((sec) => sec && sec.id && !String(sec.id).includes("hors-programme"))
    .map((sec) => {
      const periodName = String(sec.period || "Programme").trim();
      if (!periodBuckets.has(periodName)) {
        periodCounter += 1;
        periodBuckets.set(periodName, { num: periodCounter, count: 0 });
      }
      const bucket = periodBuckets.get(periodName);
      bucket.count += 1;
      const code = `${bucket.num}.${bucket.count}`;
      const domain = normalizeDomainKey(sec.cat);
      const parties = Array.isArray(sec.parties)
        ? sec.parties.map((pt, idx) => ({
            id: `${sec.id}::p-${idx}`,
            code: `${code}.${idx + 1}`,
            titre: pt.titre,
            contenus: Array.isArray(pt.contenus) ? pt.contenus : [],
            capacites: Array.isArray(pt.capacites) ? pt.capacites : [],
          }))
        : [];

      return {
        ...sec,
        branchId: String(branchId).toLowerCase(),
        code,
        periodIndex: bucket.num,
        periodLabel: periodName,
        domain,
        parties,
      };
    });
}
