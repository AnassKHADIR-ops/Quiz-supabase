/**
 * Données officielles et repères historiques du Concours Groupe ISCAE.
 * Sources : Notice « Déroulement des épreuves écrites et orales » (2017–2018),
 * Guide du Préparationnaire — Master Grande École ISCAE (4e éd., mars 2023),
 * et sujets officiels d'annales (2012, 2014, 2018, 2021, 2024, 2025).
 */

export const ISCAE_GUIDE = {
  title: "Concours d'accès au Groupe ISCAE",
  subtitle:
    "Institut Supérieur de Commerce et d'Administration des Entreprises — Casablanca & Rabat",
  disclaimer:
    "Les tableaux de durées, coefficients et seuils ci-dessous reprennent des repères officiels historiques (notice 2017–2018 et tableau indicatif 2021 du Guide 2023). Vérifiez systématiquement l'avis de concours de la session en cours sur groupeiscae.ma.",
  officialUrl: "https://www.groupeiscae.ma",

  keyStats: [
    { label: "Condition d'âge (PGE)", value: "23 ans max", note: "au 31 décembre de l'année du concours" },
    { label: "Pondération finale", value: "50 % / 50 %", note: "Épreuves écrites (1) et Entretien oral (1)" },
    { label: "Entretien oral", value: "20 min", note: "Bilingue français / anglais à Casablanca" },
    { label: "Barème QCM Maths", value: "+2 / −1 / 0", note: "Réponse unique, sans calculatrice" },
  ],

  accessTracks: [
    {
      code: "PGE · CPGE",
      title: "Programme Grande École — Classes Préparatoires",
      audience: "ECS, ECT, ECE (et MP / PC via attestation CNC)",
      detail:
        "Tous les candidats des CPGE économiques et commerciales régulièrement inscrits sont présélectionnés d'office aux épreuves écrites. Les élèves de MP/PC déposent une attestation d'admissibilité au CNC qui remplace l'écrit pour le classement vers l'oral.",
    },
    {
      code: "PGE · ES",
      title: "Programme Grande École — Enseignement Supérieur (Bac+2)",
      audience: "Étudiants en 2e année d'Économie ou Gestion (≤ 23 ans)",
      detail:
        "Présélection sur dossier (moyennes semestrielles selon l'établissement d'origine), suivie des épreuves écrites puis de l'oral. En 2021 et 2022, les écrits ES avaient été exceptionnellement remplacés par une présélection directe vers l'oral.",
    },
    {
      code: "PASSERELLE",
      title: "Concours Passerelle — Accès direct en 2e année PGE",
      audience: "Titulaires d'une Licence (Bac+3) en Économie ou Gestion",
      detail:
        "Dispositif ouvert depuis 2021 : présélection sur la moyenne des 6 semestres selon la provenance (Licence fondamentale, ISCAE, privé reconnu, EST/LP), suivie de l'entretien oral d'admission.",
    },
    {
      code: "POST-BAC",
      title: "Licence Fondamentale en Sciences de Gestion",
      audience: "Bacheliers (accès post-bac)",
      detail:
        "Épreuve écrite de Mathématiques sous forme de QCM indépendant de 2 heures (20 questions, barème +2 / −1 / 0 observé sur les sessions 2018 et 2025), sans calculatrice ni documents.",
    },
  ],

  stages: [
    {
      number: "01",
      title: "Présélection",
      meta: "D'office (CPGE) · Sur dossier (ES & Passerelle)",
      description:
        "Les candidats CPGE (ECS, ECE, ECT) accèdent directement aux écrits. Les candidats issus de l'enseignement supérieur et de la passerelle Bac+3 sont sélectionnés selon des seuils de moyenne par type d'établissement.",
    },
    {
      number: "02",
      title: "Épreuves écrites",
      meta: "1 journée · Casablanca ou Rabat",
      description:
        "Organisées dans le centre choisi lors de l'inscription. L'anglais est commun à toutes les voies ; les autres matières dépendent de la filière. En mathématiques : QCM à choix unique, règle graduée seule autorisée, téléphones éteints.",
    },
    {
      number: "03",
      title: "Entretien oral bilingue",
      meta: "20 min · Exclusivement à Casablanca · Poids 50 %",
      description:
        "Réservé aux candidats admissibles, affectés par tirage au sort devant un jury tripartite (Professeur Chercheur, membre anglophone, Alumni expérimenté) : présentation personnelle en français et en anglais, parcours, motivation et culture générale.",
    },
  ],

  coefficients: {
    ref2021: {
      id: "ref2021",
      label: "Tableau indicatif 2021 (Guide 2023)",
      columns: ["Épreuve", "Durée", "CPGE ECS", "CPGE ECT", "Ens. Sup. (ES)"],
      rows: [
        { name: "Mathématiques I", duration: "1 h 30", values: ["—", "1", "—"] },
        { name: "Mathématiques II", duration: "2 h", values: ["2", "—", "—"] },
        { name: "Culture générale", duration: "1 h 30", values: ["2", "2", "—"] },
        { name: "Anglais", duration: "1 h", values: ["2", "1", "2"] },
        { name: "Comptabilité – Gestion", duration: "2 h", values: ["—", "2", "2"] },
        { name: "Économie", duration: "1 h", values: ["—", "—", "2"] },
      ],
      totals: ["Total coefficients écrits", "—", "6", "6", "6"],
      footnote:
        "Un tiret (—) indique que l'épreuve n'est pas prévue pour la filière concernée (et non un coefficient nul). Pondération globale : 50 % écrits / 50 % oral.",
    },
    ref2017: {
      id: "ref2017",
      label: "Repère antérieur (Notice 2017–2018)",
      columns: ["Épreuve", "Durée", "ECS", "ECE", "ECT", "ES"],
      rows: [
        { name: "Mathématiques I", duration: "2 h", values: ["—", "1", "1", "—"] },
        { name: "Mathématiques II", duration: "3 h", values: ["2", "—", "—", "—"] },
        { name: "Culture générale", duration: "2 h", values: ["2", "1", "2", "—"] },
        { name: "Anglais", duration: "2 h", values: ["2", "2", "1", "2"] },
        { name: "Économie (CPGE)", duration: "3 h", values: ["—", "2", "—", "—"] },
        { name: "Comptabilité – Gestion", duration: "3 h", values: ["—", "—", "2", "2"] },
        { name: "Économie (ES)", duration: "2 h", values: ["—", "—", "—", "2"] },
      ],
      totals: ["Total coefficients écrits", "—", "6", "6", "6", "6"],
      footnote:
        "Issu du document « Déroulement des épreuves écrites et orales — Concours d'accès en 1re année 2017–2018 ». Les durées ont depuis été raccourcies dans les sessions ultérieures.",
    },
  },

  scoring: {
    rules: [
      { label: "Bonne réponse", value: "+2 pts", tone: "positive" },
      { label: "Mauvaise réponse", value: "−1 pt", tone: "negative" },
      { label: "Abstention (vide)", value: "0 pt", tone: "neutral" },
    ],
    strategy:
      "Sur 5 propositions (A, B, C, D et « E : Autre réponse »), cocher au hasard donne une espérance négative (−0,4 pt). L'espérance devient strictement positive uniquement lorsque votre certitude dépasse 1/3 (calcul vérifié ou au moins 3 distracteurs éliminés avec certitude). Ne négligez jamais « E : Autre réponse », qui représente fréquemment 15 % à 25 % des réponses exactes dans les annales ISCAE.",
  },

  syllabi: [
    {
      title: "Mathématiques I (CPGE ECT / ECE — Coef. 1)",
      items: [
        "Combinatoire et dénombrement",
        "Probabilités discrètes et continues",
        "Statistique descriptive",
        "Algèbre linéaire (matrices, systèmes, diagonalisation)",
        "Analyse : suites, fonctions numériques, calcul intégral",
      ],
    },
    {
      title: "Mathématiques II (CPGE ECS — Coef. 2)",
      items: [
        "Algèbre, polynômes et combinatoire",
        "Algèbre linéaire, réduction et espaces euclidiens",
        "Nombres réels, suites et séries numériques",
        "Fonctions d'une variable : calcul différentiel, intégrales impropres, équivalents",
        "Fonctions de plusieurs variables : gradient, Hessienne, extrema locaux et globaux",
        "Statistique descriptive, probabilités conjointes, corrélation et chaînes de Markov",
        "Éléments d'algorithmique",
      ],
    },
    {
      title: "Autres épreuves écrites du concours",
      items: [
        "Culture générale : dissertation structurée (problématique, plan en 2 ou 3 parties, exemples précis, qualité rédactionnelle).",
        "Anglais : 4 volets — Structure, Vocabulary, Reading comprehension (QCM) et Writing (≤ 200 mots).",
        "Économie : circuit économique, équilibre micro/macroéconomique, monnaie et crédit, comptabilité nationale, échanges internationaux, croissance.",
        "Comptabilité – Gestion : Management, comptabilité générale et analytique, mathématiques financières et informatique de gestion (MERISE/UML, algorithmique).",
      ],
    },
  ],

  thresholds: {
    es: [
      { source: "Public (ISCAE Bachelor & ENCG)", y2020: "13,22", y2021: "13,80", y2022: "14,00" },
      { source: "Public (Facultés)", y2020: "13,70", y2021: "14,50", y2022: "14,50" },
      { source: "Établissements privés reconnus", y2020: "14,88", y2021: "16,00", y2022: "16,00" },
      { source: "EST / Autres", y2020: "15,88", y2021: "16,00 – 17,00", y2022: "17,00" },
    ],
    passerelle: [
      { source: "ISCAE (Licence)", y2021: "12,90", y2022: "—" },
      { source: "Public (Licence Fondamentale)", y2021: "14,50", y2022: "14,75" },
      { source: "Universités & Privé reconnu", y2021: "15,00", y2022: "16,12" },
      { source: "EST / Licence Pro / Autres", y2021: "16,00", y2022: "15,63" },
    ],
  },

  adviceGroups: [
    {
      title: "Méthode de préparation aux écrits",
      items: [
        "Vérifiez d'abord votre filière et travaillez en priorité les annales correspondantes (Maths II pour ECS, Maths I pour ECT/ECE, Maths Licence pour Post-Bac).",
        "Composez systématiquement en temps limité (2 h) et sans calculatrice ni documents afin d'acquérir les réflexes de calcul mental.",
        "Tenez un carnet d'erreurs recensant la notion testée, le piège rencontré (domaine de définition, signe, condition de convergence) et le contrôle final.",
      ],
    },
    {
      title: "Stratégie le jour du QCM Mathématiques",
      items: [
        "Commencez par un premier passage rapide (10 minutes) pour sécuriser les questions directes (+2 assurés) avant les calculs longs.",
        "Exploitez les indications imprimées sur le sujet : elles orientent presque toujours vers la méthode la plus courte.",
        "Contrôlez vos résultats par des tests simples (n = 1 ou n = 2 pour une puissance de matrice, trace/déterminant pour un spectre, somme des probabilités égale à 1).",
        "Soignez le report sur la grille de réponses (une seule case par question) et vérifiez l'identification sur chaque copie.",
      ],
    },
    {
      title: "Réussir l'entretien oral bilingue (50 % de la note)",
      items: [
        "Préparez une présentation personnelle claire de 2 à 3 minutes en français et en anglais (parcours, engagements associatifs, projet professionnel).",
        "Suivez l'actualité économique marocaine et internationale afin d'argumenter de façon nuancée face au jury.",
        "Démontrez autonomie, esprit d'équipe, cohérence d'orientation et connaissance précise du Programme Grande École ISCAE.",
      ],
    },
  ],

  /**
   * Cartes matières officielles du concours ISCAE.
   * Permet d'enrichir les matières existantes en base (Mathématiques) et
   * d'afficher proprement les emplacements des matières à compléter ensuite.
   */
  officialSubjects: [
    {
      key: "mathematiques",
      name: "Mathématiques",
      subtitle: "Maths II (ECS · Coef. 2) · Maths I (ECT/ECE · Coef. 1) · Licence Post-Bac",
      badge: "QCM officiels corrigés",
      libraryBadge: null,
      duration: "1 h 30 – 2 h",
      coef: "Coef. 1 à 2",
      activeByDefault: true,
    },
    {
      key: "anglais",
      name: "Anglais",
      subtitle: "Épreuve commune — Reading, Structure, Vocabulary (QCM) & Writing",
      badge: "QCM & Writing (2012–2022)",
      libraryBadge: "18 QCM + 10 sujets Writing",
      duration: "1 h",
      coef: "Coef. 1 à 2",
      activeByDefault: true,
    },
    {
      key: "culture generale",
      name: "Culture générale",
      subtitle: "Dissertations corrigées intégrales (2012–2022) — CPGE ECS & ECT",
      badge: "13 dissertations corrigées",
      libraryBadge: "13 dissertations corrigées",
      duration: "1 h 30",
      coef: "Coef. 2",
      activeByDefault: true,
    },
    {
      key: "comptabilite",
      name: "Comptabilité – Gestion",
      subtitle: "Management, Comptabilité générale/analytique & Informatique (2012–2022)",
      badge: "13 annales corrigées",
      libraryBadge: "13 annales corrigées",
      duration: "2 h",
      coef: "Coef. 2",
      activeByDefault: true,
    },
    {
      key: "economie",
      name: "Économie",
      subtitle: "Annales corrigées (2017–2019), méthodologie de synthèse & programme officiel",
      badge: "3 annales + Méthodologie",
      libraryBadge: "3 annales + Méthodologie",
      duration: "1 h",
      coef: "Coef. 2",
      activeByDefault: true,
    },
  ],
};

/**
 * Détermine la catégorie de matière ISCAE à partir de son nom en base.
 */
export function getIscaeSubjectMode(subjectName = "") {
  const norm = subjectName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  if (norm.includes("math")) return "mathematiques";
  if (norm.includes("anglais")) return "anglais";
  if (norm.includes("culture")) return "culture-generale";
  if (norm.includes("comptab") || norm.includes("gestion")) return "comptabilite-gestion";
  if (norm.includes("econom")) return "economie";
  return "other";
}

/**
 * Regroupe les QCM d'Anglais ISCAE par filière et période
 * (CPGE Option S, CPGE Option T, CPGE Commun 2012–2019, Enseignement Supérieur 2017–2020).
 */
export function groupIscaeEnglishExams(exams = []) {
  const groups = [
    {
      id: "eng-cpge-s",
      title: "CPGE Option S (ECS) — Sessions 2020 à 2022",
      subtitle: "Reading Comprehension, Structure & Grammar, Vocabulary — QCM officiels corrigés (1 h)",
      items: [],
    },
    {
      id: "eng-cpge-t",
      title: "CPGE Option T (ECT) — Sessions 2020 à 2022",
      subtitle: "Reading Comprehension, Structure & Grammar, Vocabulary — QCM officiels corrigés (1 h)",
      items: [],
    },
    {
      id: "eng-cpge-commun",
      title: "CPGE (Épreuve commune) — Sessions 2012 à 2019",
      subtitle: "Annales QCM corrigées du Guide du Préparationnaire (Structure, Vocabulary & Reading)",
      items: [],
    },
    {
      id: "eng-es",
      title: "Enseignement Supérieur (Bac+2 / Bac+3) — Sessions 2017 à 2020",
      subtitle: "Épreuves officielles d'Anglais corrigées (1 h)",
      items: [],
    },
    {
      id: "eng-autres",
      title: "Autres épreuves d'Anglais ISCAE",
      subtitle: "",
      items: [],
    },
  ];

  const sorted = [...exams].sort((a, b) => (b.year || 0) - (a.year || 0));
  for (const ex of sorted) {
    const t = `${ex.title || ""} ${ex.description || ""}`.toLowerCase();
    if (t.includes("enseignement supérieur") || t.includes("enseignement superieur")) {
      groups[3].items.push(ex);
    } else if (t.includes("option s") || t.includes("ecs")) {
      groups[0].items.push(ex);
    } else if (t.includes("option t") || t.includes("ect")) {
      groups[1].items.push(ex);
    } else if (t.includes("cpge")) {
      groups[2].items.push(ex);
    } else {
      groups[4].items.push(ex);
    }
  }
  return groups.filter((g) => g.items.length > 0);
}

/**
 * Regroupe les QCM de Mathématiques ISCAE par parcours officiel
 * pour un affichage clair et ordonné sur la page matière.
 */
export function groupIscaeMathExams(exams = []) {
  const groups = [
    {
      id: "maths-2-ecs",
      title: "Grande École — Mathématiques II (CPGE ECS · Coef. 2)",
      subtitle: "Algèbre linéaire, analyse approfondie, fonctions de plusieurs variables et probabilités",
      items: [],
    },
    {
      id: "maths-1-ect",
      title: "Grande École — Mathématiques I (CPGE ECT / ECE · Coef. 1)",
      subtitle: "Combinatoire, probabilités, algèbre linéaire, suites, fonctions et intégrales",
      items: [],
    },
    {
      id: "licence-postbac",
      title: "Licence Fondamentale en Sciences de Gestion (Post-Bac)",
      subtitle: "Épreuves officielles de mathématiques — 20 questions indépendantes (2 h)",
      items: [],
    },
    {
      id: "autres",
      title: "Autres épreuves de Mathématiques ISCAE",
      subtitle: "",
      items: [],
    },
  ];

  const sorted = [...exams].sort((a, b) => (b.year || 0) - (a.year || 0));

  for (const ex of sorted) {
    const t = `${ex.title || ""} ${ex.description || ""}`.toLowerCase();
    if (t.includes("licence fondamentale") || t.includes("post-bac") || (ex.year === 2018 && !t.includes("mathématiques i") && !t.includes("mathématiques ii"))) {
      groups[2].items.push(ex);
    } else if (t.includes("mathématiques ii") || t.includes("mathématiques 2") || t.includes("maths 2") || t.includes("ecs")) {
      groups[0].items.push(ex);
    } else if (t.includes("mathématiques i") || t.includes("mathématiques 1") || t.includes("maths 1") || t.includes("ect") || t.includes("ece")) {
      groups[1].items.push(ex);
    } else {
      groups[3].items.push(ex);
    }
  }

  return groups.filter((g) => g.items.length > 0);
}
