import PROGRAMMES_DATA from "../data/programmesOfficielsData.js";
import { normalizeCategoryKey, stripAccents } from "./academicUtils.js";

const STOPWORDS = new Set([
  "de", "du", "des", "la", "le", "les", "un", "une", "et", "ou", "en", "au", "aux",
  "sur", "dans", "par", "pour", "avec", "sans", "d", "l", "a", "etude", "notion",
  "notions", "elements", "element", "complements", "complement", "rappels", "rappel",
  "introduction", "generalites", "calcul", "calculs", "theorie", "cas", "une", "deux",
  "variable", "variables", "reelle", "reelles", "reel", "reels", "complexe", "complexes",
  "chapitre", "cours", "partie", "periode", "seconde", "premiere", "fonctions", "fonction",
]);

function normalizeText(str = "") {
  return stripAccents(String(str || ""))
    .replace(/\$[^$]*\$/g, " ")
    .replace(/[^a-z0-9/\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(str = "") {
  return normalizeText(str)
    .split(/[\s/-]+/)
    .filter((t) => t.length >= 3 && !STOPWORDS.has(t));
}

function filterSectionParties(section, partMatchers) {
  if (!section) return null;
  if (!Array.isArray(partMatchers) || partMatchers.length === 0) return section;
  const filtered = (section.parties || []).filter((p) => {
    const pt = normalizeText(p.titre);
    return partMatchers.some((m) => pt.includes(normalizeText(m)));
  });
  if (filtered.length === 0) return section;
  return {
    ...section,
    parties: filtered,
  };
}

/**
 * Règles de correspondance explicites (prioritaires) pour garantir un appariement
 * chirurgical entre les chapitres de la plateforme (statiques ou synchronisés WordPress)
 * et les sections / sous-parties exactes du programme officiel marocain de chaque filière.
 *
 * Chaque règle : { test: (normTitre, normDesc, ch) => boolean, refs: [{ id, parts?: string[] }] }
 */
const BRANCH_RULES = {
  mp: [
    { test: (t) => t.includes("structure") && t.includes("algebriq"), refs: [{ id: "mp-structures-algebriques" }] },
    { test: (t) => (t.includes("algebre lineaire") || t.includes("complements d algebre")) && !t.includes("reduction"), refs: [{ id: "mp-reduction", parts: ["complements d algebre lineaire"] }] },
    { test: (t) => t.includes("reduction"), refs: [{ id: "mp-reduction", parts: ["sous-espaces stables", "polynome caracteristique", "diagonalisables", "trigonalisables", "nilpotents", "polynomes d un endomorphisme", "decomposition des noyaux", "polynome annulateur", "cayley-hamilton"] }] },
    { test: (t) => t.includes("topologie") || t.includes("espaces normes"), refs: [{ id: "mp-topologie" }] },
    { test: (t) => t.includes("series numeriques") && !t.includes("fonctions"), refs: [{ id: "mp-series-sommables", parts: ["revisions sur les series numeriques", "series a valeurs dans un espace norme"] }] },
    { test: (t) => t.includes("familles sommables"), refs: [{ id: "mp-series-sommables", parts: ["familles sommables"] }] },
    { test: (t) => t.includes("suites et series de fonctions") || t.includes("series de fonctions"), refs: [{ id: "mp-suites-series-fonctions" }] },
    { test: (t) => t.includes("series entieres"), refs: [{ id: "mp-series-entieres" }] },
    { test: (t) => t.includes("fonctions vectorielles"), refs: [{ id: "mp-fonctions-vectorielles" }] },
    { test: (t) => (t.includes("integration") || t.includes("integrales generalisees")) && !t.includes("parametre"), refs: [{ id: "mp-fonctions-vectorielles", parts: ["integration sur un segment"] }, { id: "mp-integrales-parametre", parts: ["passage a la limite sous l integrale"] }] },
    { test: (t) => t.includes("integrales a parametre") || t.includes("integrales dependant"), refs: [{ id: "mp-integrales-parametre" }] },
    { test: (t) => t.includes("equations differentielles"), refs: [{ id: "mp-equadiff" }] },
    { test: (t) => t.includes("calcul differentiel"), refs: [{ id: "mp-calcul-differentiel" }] },
    { test: (t) => t.includes("prehilbertien") || t.includes("euclidien"), refs: [{ id: "mp-euclidien" }] },
    { test: (t) => t.includes("probabilit"), refs: [{ id: "mp-probabilites" }] },
  ],
  psi: [
    { test: (t) => (t.includes("algebre lineaire") || t.includes("complements d algebre")) && !t.includes("reduction"), refs: [{ id: "psi-complements-algebre" }] },
    { test: (t) => t.includes("reduction") && t.includes("differentiel"), refs: [{ id: "psi-reduction" }, { id: "psi-equadiff" }] },
    { test: (t) => t.includes("reduction"), refs: [{ id: "psi-reduction" }] },
    { test: (t) => t.includes("topologie") || t.includes("espaces normes"), refs: [{ id: "psi-topologie" }] },
    { test: (t) => t.includes("series numeriques") && !t.includes("fonctions"), refs: [{ id: "psi-series-fonctions", parts: ["complements sur les series numeriques"] }] },
    { test: (t) => t.includes("familles sommables"), refs: [{ id: "psi-probabilites", parts: ["ensembles denombrables"] }] },
    { test: (t) => t.includes("suites et series de fonctions") || t.includes("series de fonctions"), refs: [{ id: "psi-series-fonctions", parts: ["modes de convergence", "stabilite des proprietes"] }] },
    { test: (t) => t.includes("series entieres"), refs: [{ id: "psi-series-entieres" }] },
    { test: (t) => t.includes("fonctions vectorielles") || t.includes("arcs parametres"), refs: [{ id: "psi-fonctions-vectorielles-arcs" }] },
    { test: (t) => (t.includes("integration") || t.includes("integrales generalisees")) && !t.includes("parametre"), refs: [{ id: "psi-integration" }] },
    { test: (t) => t.includes("integrales a parametre") || t.includes("integrales dependant"), refs: [{ id: "psi-integrales-parametre" }] },
    { test: (t) => t.includes("equations differentielles"), refs: [{ id: "psi-equadiff" }] },
    { test: (t) => t.includes("calcul differentiel"), refs: [{ id: "psi-calcul-differentiel" }] },
    { test: (t) => t.includes("prehilbertien") || t.includes("euclidien") || t.includes("isometrie"), refs: [{ id: "psi-euclidien" }] },
    { test: (t) => t.includes("probabilit"), refs: [{ id: "psi-probabilites" }] },
  ],
  mpsi: [
    { test: (t) => t.includes("logique") || t.includes("ensemblist"), refs: [{ id: "mpsi-logique-ensembles" }] },
    { test: (t) => t.includes("sommes et produits") || t.includes("calculs algebriques"), refs: [{ id: "mpsi-complements-calcul-algebrique" }] },
    { test: (t) => t.includes("suites") && !t.includes("series"), refs: [{ id: "mpsi-suites-numeriques" }] },
    { test: (t) => t.includes("complexes") && !t.includes("suites"), refs: [{ id: "mpsi-nombres-complexes" }] },
    { test: (t) => t.includes("nombres reels"), refs: [{ id: "mpsi-nombres-reels" }] },
    { test: (t) => t.includes("usuelles") || t.includes("convex"), refs: [{ id: "mpsi-fonctions-usuelles-convexes" }] },
    { test: (t) => t.includes("primitives") || t.includes("equations differentielles"), refs: [{ id: "mpsi-primitives-equations-differentielles" }] },
    { test: (t) => t.includes("limites") || t.includes("continuite"), refs: [{ id: "mpsi-fonctions-limites-continuite" }] },
    { test: (t) => t.includes("derivation"), refs: [{ id: "mpsi-fonctions-derivation" }] },
    { test: (t) => t.includes("developpement") || t.includes("asymptotique"), refs: [{ id: "mpsi-developpements-limites" }] },
    { test: (t) => t.includes("integration") && t.includes("taylor"), refs: [{ id: "mpsi-integration-segment" }, { id: "mpsi-developpements-limites" }] },
    { test: (t) => t.includes("integration") && (t.includes("generalise") || t.includes("intervalle")), refs: [{ id: "mpsi-integration-intervalle" }] },
    { test: (t) => t.includes("integration") && t.includes("segment"), refs: [{ id: "mpsi-integration-segment" }] },
    { test: (t) => t.includes("series numeriques"), refs: [{ id: "mpsi-series-numeriques" }] },
    { test: (t) => t.includes("arithmetique"), refs: [{ id: "mpsi-arithmetique-entiers" }] },
    { test: (t) => t.includes("structures algebriques") || (t.includes("groupes") && t.includes("anneaux")), refs: [{ id: "mpsi-structures-algebriques" }] },
    { test: (t) => t.includes("polynomes") || t.includes("fractions rationnelles"), refs: [{ id: "mpsi-polynomes-fractions-rationnelles" }] },
    { test: (t) => t.includes("espaces vectoriels") && t.includes("applications lineaires"), refs: [{ id: "mpsi-espaces-vectoriels" }, { id: "mpsi-applications-lineaires" }] },
    { test: (t) => t.includes("espaces vectoriels") && t.includes("affines"), refs: [{ id: "mpsi-espaces-vectoriels" }, { id: "mpsi-sous-espaces-affines" }] },
    { test: (t) => t.includes("espaces vectoriels"), refs: [{ id: "mpsi-espaces-vectoriels" }] },
    { test: (t) => t.includes("applications lineaires"), refs: [{ id: "mpsi-applications-lineaires" }] },
    { test: (t) => t.includes("matriciel") || t.includes("matrices"), refs: [{ id: "mpsi-calcul-matriciel-systemes" }, { id: "mpsi-matrices" }] },
    { test: (t) => t.includes("determinant") || t.includes("symetrique"), refs: [{ id: "mpsi-groupe-symetrique-determinants" }] },
    { test: (t) => t.includes("prehilbertien") || t.includes("produit scalaire") || t.includes("euclidien"), refs: [{ id: "mpsi-espaces-prehilbertiens" }] },
    { test: (t) => t.includes("deux variables"), refs: [{ id: "mpsi-fonctions-deux-variables" }] },
    { test: (t) => t.includes("denombrement") && t.includes("probabilit"), refs: [{ id: "mpsi-denombrement" }, { id: "mpsi-probabilites-univers-fini" }] },
    { test: (t) => t.includes("denombrement"), refs: [{ id: "mpsi-denombrement" }] },
    { test: (t) => t.includes("probabilit"), refs: [{ id: "mpsi-probabilites-univers-fini" }] },
  ],
  pcsi: [
    { test: (t) => t.includes("preliminaire") || t.includes("trigonometrie"), refs: [{ id: "pcsi-nombres-complexes", parts: ["trigonometrie"] }, { id: "pcsi-complements-calcul-algebrique" }] },
    { test: (t) => t.includes("logique") || t.includes("ensemblist") || (t.includes("ensembles") && t.includes("applications")), refs: [{ id: "pcsi-logique-ensembles" }] },
    { test: (t) => t.includes("entiers") || t.includes("reels"), refs: [{ id: "pcsi-entiers-rationnels-reels" }] },
    { test: (t) => t.includes("complexes") && !t.includes("suites"), refs: [{ id: "pcsi-nombres-complexes" }] },
    { test: (t) => t.includes("sommes") || t.includes("calcul algebrique"), refs: [{ id: "pcsi-complements-calcul-algebrique" }] },
    { test: (t) => t.includes("suites"), refs: [{ id: "pcsi-suites-numeriques" }] },
    { test: (t) => t.includes("limites") || t.includes("continuite"), refs: [{ id: "pcsi-fonctions-limites-continuite" }] },
    { test: (t) => t.includes("derivation"), refs: [{ id: "pcsi-fonctions-derivation" }] },
    { test: (t) => t.includes("usuelles") || t.includes("convex"), refs: [{ id: "pcsi-fonctions-usuelles-convexes" }] },
    { test: (t) => t.includes("integration") && t.includes("differentiel"), refs: [{ id: "pcsi-primitives-equations-differentielles" }, { id: "pcsi-integration-segment" }] },
    { test: (t) => t.includes("primitives") || t.includes("equations differentielles"), refs: [{ id: "pcsi-primitives-equations-differentielles" }] },
    { test: (t) => t.includes("integration"), refs: [{ id: "pcsi-integration-segment" }] },
    { test: (t) => t.includes("polynomes") || t.includes("fractions"), refs: [{ id: "pcsi-polynomes-fractions-rationnelles" }] },
    { test: (t) => t.includes("developpement") || t.includes("asymptotique"), refs: [{ id: "pcsi-developpements-limites" }] },
    { test: (t) => t.includes("espaces vectoriels") || t.includes("algebre lineaire") || t.includes("applications lineaires"), refs: [{ id: "pcsi-espaces-vectoriels-applications-lineaires" }] },
    { test: (t) => t.includes("matriciel") || t.includes("matrices") || t.includes("determinant") || t.includes("systemes lineaires"), refs: [{ id: "pcsi-calcul-matriciel-systemes" }, { id: "pcsi-matrices-determinants" }] },
    { test: (t) => t.includes("prehilbertien") || t.includes("euclidien") || t.includes("produit scalaire"), refs: [{ id: "pcsi-espaces-prehilbertiens" }] },
    { test: (t) => t.includes("series numeriques"), refs: [{ id: "pcsi-series-numeriques" }] },
    { test: (t) => t.includes("deux variables"), refs: [{ id: "pcsi-fonctions-deux-variables" }] },
    { test: (t) => t.includes("denombrement"), refs: [{ id: "pcsi-denombrement" }] },
    { test: (t) => t.includes("univers quelconque") || t.includes("discret"), refs: [{ id: "pcsi-probabilites-univers-quelconque" }] },
    { test: (t) => t.includes("probabilit"), refs: [{ id: "pcsi-probabilites-univers-fini" }, { id: "pcsi-probabilites-univers-quelconque" }] },
  ],
  tsi1: [
    { test: (t) => t.includes("logique") || t.includes("raisonnement") || t.includes("ensemblist"), refs: [{ id: "tsi1-vocabulaire-ensembliste" }] },
    { test: (t) => t.includes("calcul numerique") || t.includes("arithmetique") || t.includes("sommes") || t.includes("calcul algebrique"), refs: [{ id: "tsi1-complements-calcul-algebrique" }] },
    { test: (t) => t.includes("complexes") && !t.includes("suites"), refs: [{ id: "tsi1-nombres-complexes" }] },
    { test: (t) => t.includes("geometrie"), refs: [{ id: "tsi1-geometrie-plan-espace" }] },
    { test: (t) => t.includes("polynomes") || t.includes("fractions"), refs: [{ id: "tsi1-polynomes-fractions" }] },
    { test: (t) => t.includes("matrices") || t.includes("matriciel") || t.includes("systemes lineaires"), refs: [{ id: "tsi1-calcul-matriciel-systemes" }, { id: "tsi1-representations-matricielles" }] },
    { test: (t) => t.includes("espaces vectoriels"), refs: [{ id: "tsi1-espaces-vectoriels" }] },
    { test: (t) => t.includes("applications lineaires"), refs: [{ id: "tsi1-applications-lineaires" }] },
    { test: (t) => t.includes("suites"), refs: [{ id: "tsi1-reels-suites" }] },
    { test: (t) => t.includes("limites") || t.includes("continuite"), refs: [{ id: "tsi1-limites-continuite" }] },
    { test: (t) => t.includes("derivation"), refs: [{ id: "tsi1-derivation-suites-recurrentes" }] },
    { test: (t) => t.includes("usuelles") || t.includes("convex"), refs: [{ id: "tsi1-fonctions-usuelles-convexes" }] },
    { test: (t) => t.includes("developpement") || t.includes("asymptotique"), refs: [{ id: "tsi1-developpements-limites" }] },
    { test: (t) => t.includes("integration"), refs: [{ id: "tsi1-integration-segment" }, { id: "tsi1-primitives-edl", parts: ["calcul de primitives"] }] },
    { test: (t) => t.includes("equations differentielles") || t.includes("primitives"), refs: [{ id: "tsi1-primitives-edl" }] },
    { test: (t) => t.includes("denombrement"), refs: [{ id: "tsi1-denombrement" }] },
    { test: (t) => t.includes("variables aleatoires"), refs: [{ id: "tsi1-probabilites-univers-fini", parts: ["variables aleatoires"] }] },
    { test: (t) => t.includes("probabilit"), refs: [{ id: "tsi1-probabilites-univers-fini" }] },
  ],
  tsi2: [
    { test: (t) => t.includes("reduction") && t.includes("symetrique"), refs: [{ id: "tsi2-reduction" }, { id: "tsi2-espaces-prehilbertiens-euclidiens", parts: ["matrices symetriques"] }] },
    { test: (t) => t.includes("reduction"), refs: [{ id: "tsi2-reduction" }] },
    { test: (t) => t.includes("determinant"), refs: [{ id: "tsi2-determinants" }] },
    { test: (t) => t.includes("algebre lineaire") || t.includes("espaces vectoriels"), refs: [{ id: "tsi2-rappels-complements-algebre" }] },
    { test: (t) => t.includes("integrales") && t.includes("series entieres"), refs: [{ id: "tsi2-integration-intervalle" }, { id: "tsi2-series-entieres" }] },
    { test: (t) => t.includes("integrales") || t.includes("integration"), refs: [{ id: "tsi2-integration-intervalle" }] },
    { test: (t) => t.includes("series entieres"), refs: [{ id: "tsi2-series-entieres" }] },
    { test: (t) => t.includes("series numeriques"), refs: [{ id: "tsi2-series-numeriques" }] },
    { test: (t) => t.includes("fourier"), refs: [{ id: "tsi2-series-de-fourier" }] },
    { test: (t) => t.includes("arcs") || t.includes("fonctions vectorielles"), refs: [{ id: "tsi2-fonctions-vectorielles-arcs" }] },
    { test: (t) => t.includes("euclidien") || t.includes("prehilbertien"), refs: [{ id: "tsi2-espaces-prehilbertiens-euclidiens" }] },
    { test: (t) => t.includes("equations differentielles"), refs: [{ id: "tsi2-equations-differentielles" }] },
    { test: (t) => t.includes("plusieurs variables") || t.includes("calcul differentiel"), refs: [{ id: "tsi2-fonctions-plusieurs-variables" }] },
    { test: (t) => t.includes("densite"), refs: [{ id: "tsi2-variables-aleatoires-densite" }] },
    { test: (t) => t.includes("probabilit") || t.includes("variables aleatoires"), refs: [{ id: "tsi2-probabilites-discretes" }] },
  ],
  ecs1: [
    { test: (t) => t.includes("transition bac"), refs: [{ id: "ecs1-recurrence-combinatoire", parts: ["calculs algebriques"] }, { id: "ecs1-reels-polynomes", parts: ["complements sur les nombres reels"] }] },
    { test: (t) => t.includes("trigonometrie"), refs: [{ id: "ecs1-analyse-elementaire", parts: ["proprietes globales"] }] },
    { test: (t) => t.includes("recurrence") || t.includes("combinatoire") || t.includes("sommes"), refs: [{ id: "ecs1-recurrence-combinatoire" }] },
    { test: (t) => t.includes("logique") || t.includes("raisonnement") || t.includes("ensembles"), refs: [{ id: "ecs1-logique-ensembles" }] },
    { test: (t) => t.includes("polynomes") || t.includes("nombres reels"), refs: [{ id: "ecs1-reels-polynomes" }] },
    { test: (t) => t.includes("graphes"), refs: [{ id: "ecs1-theorie-graphes" }] },
    { test: (t) => t.includes("algebre lineaire") || t.includes("matriciel") || t.includes("matrices") || t.includes("espaces vectoriels"), refs: [{ id: "ecs1-algebre-lineaire" }, { id: "ecs1-complements-algebre" }] },
    { test: (t) => t.includes("suites"), refs: [{ id: "ecs1-analyse-elementaire", parts: ["suites de nombres reels"] }, { id: "ecs1-complements-analyse", parts: ["comparaison asymptotique de suites"] }] },
    { test: (t) => t.includes("series numeriques"), refs: [{ id: "ecs1-complements-analyse", parts: ["series numeriques"] }] },
    { test: (t) => t.includes("integrales generalisees"), refs: [{ id: "ecs1-complements-analyse", parts: ["integrales generalisees"] }] },
    { test: (t) => t.includes("developpements limites") || t.includes("taylor"), refs: [{ id: "ecs1-complements-analyse", parts: ["taylor", "developpements limites"] }] },
    { test: (t) => t.includes("denombrement") && t.includes("probabilit"), refs: [{ id: "ecs1-probabilites-fini" }, { id: "ecs1-probabilites-quelconque" }] },
    { test: (t) => t.includes("probabilit"), refs: [{ id: "ecs1-probabilites-fini" }, { id: "ecs1-probabilites-quelconque" }] },
  ],
  ecs2: [
    { test: (t) => t.includes("calcul matriciel"), refs: [{ id: "ecs2-algebre-lineaire-bilineaire", parts: ["complements d algebre lineaire"] }, { branch: "ecs1", id: "ecs1-algebre-lineaire", parts: ["calcul matriciel"], periodLabel: "Prérequis ECS 1 · Programme CNAEM" }] },
    { test: (t) => t.includes("algebre lineaire") && !t.includes("bilineaire") && !t.includes("reduction"), refs: [{ id: "ecs2-algebre-lineaire-bilineaire", parts: ["complements d algebre lineaire"] }] },
    { test: (t) => t.includes("reduction") && !t.includes("bilineaire") && !t.includes("symetriques"), refs: [{ id: "ecs2-algebre-lineaire-bilineaire", parts: ["elements propres"] }] },
    { test: (t) => t.includes("bilineaire") || t.includes("symetriques") || t.includes("euclidien") || t.includes("reduction"), refs: [{ id: "ecs2-algebre-lineaire-bilineaire" }, { id: "ecs2-complements-algebre-bilineaire" }] },
    { test: (t) => t.includes("suites") || t.includes("developpements limites"), refs: [{ branch: "ecs1", id: "ecs1-analyse-elementaire", periodLabel: "Prérequis ECS 1 · Programme CNAEM" }, { branch: "ecs1", id: "ecs1-complements-analyse", parts: ["comparaison", "taylor", "developpements limites"], periodLabel: "Prérequis ECS 1 · Programme CNAEM" }] },
    { test: (t) => t.includes("series numeriques"), refs: [{ branch: "ecs1", id: "ecs1-complements-analyse", parts: ["series numeriques"], periodLabel: "Prérequis ECS 1 · Programme CNAEM" }] },
    { test: (t) => t.includes("integration") || t.includes("integrales generalisees"), refs: [{ branch: "ecs1", id: "ecs1-complements-analyse", parts: ["integrales generalisees"], periodLabel: "Prérequis ECS 1 · Programme CNAEM" }] },
    { test: (t) => t.includes("optimisation") || t.includes("extrema"), refs: [{ id: "ecs2-extrema-rn" }] },
    { test: (t) => t.includes("plusieurs variables") || t.includes("differentiel"), refs: [{ id: "ecs2-fonctions-rn" }, { id: "ecs2-extrema-rn" }] },
    { test: (t) => t.includes("convergence") || t.includes("theoremes limites"), refs: [{ id: "ecs2-convergence-va" }] },
    { test: (t) => t.includes("densite") || t.includes("continues"), refs: [{ id: "ecs2-complements-probabilites" }] },
    { test: (t) => t.includes("variables aleatoires") || t.includes("probabilit"), refs: [{ id: "ecs2-complements-probabilites" }, { id: "ecs2-convergence-va" }] },
    { test: (t) => t.includes("estimation") || t.includes("statistique"), refs: [{ id: "ecs2-estimation" }] },
  ],
  ect1: [
    { test: (t) => t.includes("calcul") && t.includes("logique"), refs: [{ id: "ect1-raisonnements-ensembles-applications" }, { id: "ect1-calculs-algebriques" }] },
    { test: (t) => t.includes("logique") || t.includes("raisonnement") || t.includes("ensembles"), refs: [{ id: "ect1-raisonnements-ensembles-applications" }] },
    { test: (t) => t.includes("matriciel") || t.includes("matrices") || t.includes("determinant") || t.includes("systemes"), refs: [{ id: "ect1-systemes-matrices" }] },
    { test: (t) => t.includes("suites") && t.includes("fonctions"), refs: [{ id: "ect1-suites-polynomes" }, { id: "ect1-fonctions-limites-continuite" }, { id: "ect1-derivabilite-convexite" }, { id: "ect1-complements-analyse" }] },
    { test: (t) => t.includes("suites") || t.includes("polynomes"), refs: [{ id: "ect1-suites-polynomes" }, { id: "ect1-complements-analyse", parts: ["suites reelles"] }] },
    { test: (t) => t.includes("deriv") || t.includes("convex"), refs: [{ id: "ect1-derivabilite-convexite" }] },
    { test: (t) => t.includes("limites") || t.includes("continuite") || t.includes("fonctions"), refs: [{ id: "ect1-fonctions-limites-continuite" }, { id: "ect1-complements-analyse", parts: ["limites", "continuite", "logarithme"] }] },
    { test: (t) => t.includes("integration") || t.includes("primitives"), refs: [{ id: "ect1-primitives-integration" }] },
    { test: (t) => t.includes("denombrement"), refs: [{ id: "ect1-complements-probabilites", parts: ["coefficients binomiaux"] }] },
    { test: (t) => t.includes("probabilit") && t.includes("statistique"), refs: [{ id: "ect1-probabilites-univers-fini" }, { id: "ect1-complements-probabilites" }, { id: "ect1-statistique-univariee" }] },
    { test: (t) => t.includes("statistique"), refs: [{ id: "ect1-statistique-univariee" }] },
    { test: (t) => t.includes("probabilit"), refs: [{ id: "ect1-probabilites-univers-fini" }, { id: "ect1-complements-probabilites" }] },
  ],
  ect2: [
    { test: (t) => t.includes("matrices") && !t.includes("diagonalisation") && !t.includes("reduction"), refs: [{ id: "ect2-matrices" }] },
    { test: (t) => (t.includes("diagonalisation") || t.includes("reduction")) && !t.includes("matrices"), refs: [{ id: "ect2-reduction-matrices" }] },
    { test: (t) => t.includes("matrices") || t.includes("diagonalisation") || t.includes("reduction"), refs: [{ id: "ect2-matrices" }, { id: "ect2-reduction-matrices" }] },
    { test: (t) => t.includes("integration") && t.includes("probabilit"), refs: [{ id: "ect2-complements-integration" }, { id: "ect2-integrales-generalisees" }, { id: "ect2-va-densite" }] },
    { test: (t) => t.includes("integrales generalisees"), refs: [{ id: "ect2-integrales-generalisees" }] },
    { test: (t) => t.includes("integration"), refs: [{ id: "ect2-complements-integration" }, { id: "ect2-integrales-generalisees" }] },
    { test: (t) => t.includes("series"), refs: [{ id: "ect2-sommes-series" }] },
    { test: (t) => t.includes("plusieurs variables"), refs: [{ custom: { id: "ect2-hors-programme-fpv", period: "Repère Programme Maroc", titre: "Fonctions de plusieurs variables (Hors programme ECT 2 Maroc)", cat: "analyse", resume: "Le programme officiel marocain d'ECT 2 porte exclusivement sur les fonctions d'une variable réelle, les intégrales généralisées, les séries numériques, les matrices/réduction, les probabilités (discrètes et à densité) et l'estimation.", horsProgramme: ["Les fonctions de plusieurs variables ($\\mathbb{R}^n \\to \\mathbb{R}$, dérivées partielles, gradient, hessienne) ne figurent pas au programme officiel marocain ECT 2 (chapitre complémentaire issu du programme BCE / ECS 2)."], parties: [] } }] },
    { test: (t) => t.includes("couples"), refs: [{ id: "ect2-couples-va-finies" }] },
    { test: (t) => t.includes("discret"), refs: [{ id: "ect2-couples-va-finies" }, { id: "ect2-va-discretes-infinies" }] },
    { test: (t) => t.includes("densite"), refs: [{ id: "ect2-va-densite" }] },
    { test: (t) => t.includes("convergence") || t.includes("approximation"), refs: [{ id: "ect2-convergences-approximations" }] },
    { test: (t) => t.includes("estimation") && t.includes("statistique"), refs: [{ id: "ect2-statistiques-bivariees" }, { id: "ect2-estimation" }] },
    { test: (t) => t.includes("estimation"), refs: [{ id: "ect2-estimation" }] },
    { test: (t) => t.includes("statistique"), refs: [{ id: "ect2-statistiques-bivariees" }] },
  ],
};

/**
 * Retourne les données complètes du programme officiel d'une filière.
 */
export function getBranchProgramme(branchId) {
  const key = String(branchId || "").toLowerCase().trim();
  return PROGRAMMES_DATA[key] || null;
}

/**
 * Associe un chapitre (statique ou synchronisé depuis WordPress) aux éléments exacts
 * du programme officiel marocain de sa filière.
 * Retourne `{ branchTitle, pdfUrl, sections: [...] }` ou `null` pour les dossiers hors-programme (ex. Devoirs).
 */
export function getChapterProgramme(branchId, chapter) {
  const branchProg = getBranchProgramme(branchId);
  if (!branchProg || !chapter || typeof chapter !== "object") return null;

  const catKey = normalizeCategoryKey(chapter.cat);
  const normTitle = normalizeText(chapter.titre || "");
  const normDesc = normalizeText(chapter.description || chapter.desc || "");

  // Ne pas attacher un faux programme aux dossiers de DS/DL/Soutien/Annales concours
  if (
    catKey === "devoirs" ||
    catKey === "concours" ||
    /\bdevoirs?\s+(surveilles?|libres?)\b/.test(normTitle) ||
    /\bpreparation\s+cnaem\b/.test(normTitle)
  ) {
    return null;
  }

  const byId = new Map(branchProg.sections.map((s) => [s.id, s]));

  // 1. Correspondance explicite via rules de la filière
  const rules = BRANCH_RULES[String(branchId || "").toLowerCase()] || [];
  for (const rule of rules) {
    if (rule.test(normTitle, normDesc, chapter)) {
      const matched = [];
      for (const ref of rule.refs) {
        if (ref.custom) {
          matched.push(ref.custom);
          continue;
        }
        const sourceBranch = ref.branch ? getBranchProgramme(ref.branch) : branchProg;
        const sec = ref.branch
          ? sourceBranch?.sections?.find((s) => s.id === ref.id)
          : byId.get(ref.id);
        if (sec) {
          const sliced = filterSectionParties(sec, ref.parts);
          matched.push(ref.periodLabel ? { ...sliced, period: ref.periodLabel } : sliced);
        }
      }
      if (matched.length > 0) {
        return {
          branchTitle: branchProg.officialTitle,
          pdfUrl: branchProg.pdfUrl,
          sections: matched,
        };
      }
    }
  }

  // 2. Fallback intelligent par score lexical (titres + mots-clés + sous-parties)
  const titleTokens = new Set(tokenize(normTitle));
  const descTokens = new Set(tokenize(normDesc));

  const scored = branchProg.sections.map((sec) => {
    let score = 0;
    const secTitleNorm = normalizeText(sec.titre);
    const secTitleTokens = tokenize(sec.titre);
    const secKeywords = (sec.keywords || []).map(normalizeText);
    const partTitlesNorm = (sec.parties || []).map((p) => normalizeText(p.titre)).join(" ");

    if (normTitle && secTitleNorm && (normTitle.includes(secTitleNorm) || secTitleNorm.includes(normTitle))) {
      score += 18;
    }

    for (const tok of titleTokens) {
      if (secTitleTokens.some((st) => st === tok || st.startsWith(tok) || tok.startsWith(st))) {
        score += 6;
      }
      if (secKeywords.some((kw) => kw.includes(tok) || tok.includes(kw))) {
        score += 4;
      }
      if (partTitlesNorm.includes(tok)) {
        score += 3;
      }
    }

    for (const tok of descTokens) {
      if (secKeywords.some((kw) => kw.includes(tok))) {
        score += 1.5;
      }
    }

    if (normalizeCategoryKey(sec.cat) === catKey) {
      score += 2;
    }

    return { sec, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored[0];
  if (!top || top.score < 5) return null;

  // Inclure une 2ème section seulement si son score est très proche du meilleur (chapitre fusionné)
  const selected = [top.sec];
  if (scored[1] && scored[1].score >= Math.max(8, top.score * 0.72)) {
    selected.push(scored[1].sec);
  }

  return {
    branchTitle: branchProg.officialTitle,
    pdfUrl: branchProg.pdfUrl,
    sections: selected,
  };
}
