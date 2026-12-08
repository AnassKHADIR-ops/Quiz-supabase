import { lazy, Suspense, useId, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  Layers,
  Target,
  TrendingUp,
  Users,
} from "./Icon.jsx";
import { ISCAE_GUIDE } from "../data/iscaeGuideData.js";
import { ISCAE_PDF_CATALOG } from "../data/iscae/iscaePdfCatalog.js";
import IscaeGlassDialog from "./IscaeGlassDialog.jsx";
import PdfPreviewModal from "./PdfPreviewModal.jsx";

const IscaeSchoolGuideTabs = lazy(() => import("./IscaeSchoolGuideTabs.jsx"));

const TICKER_ITEMS = [
  "CPGE ECS / ECT / ECE : 100 % présélectionnés aux écrits",
  "Barème QCM Mathématiques : +2 bonne réponse · −1 fausse · 0 vide",
  "Pondération admission : 50 % écrits · 50 % entretien oral bilingue",
  "Réseau international : 46 écoles partenaires dans 21 pays",
  "52 témoignages authentiques d'étudiants PGE et d'Alumnis",
  "Annales PDF consultables en ligne et téléchargeables gratuitement",
];

const BENTO_TILES = [
  {
    id: "deroulement",
    kicker: "Étape par étape",
    title: "Déroulement & Voies d'accès",
    summary: "3 étapes (présélection, écrits, oral bilingue) et les 4 filières éligibles.",
    Icon: GraduationCap,
  },
  {
    id: "coefficients",
    kicker: "Notation officielle",
    title: "Coefficients & Barème QCM",
    summary: "Tableaux comparatifs 2021 vs 2017–2018 et stratégie +2 / −1 / 0.",
    Icon: Award,
  },
  {
    id: "programmes",
    kicker: "Révisions & Seuils",
    title: "Programmes, Seuils & Conseils",
    summary: "Programmes détaillés, seuils historiques 2020–2022 et méthode concours.",
    Icon: TrendingUp,
  },
  {
    id: "groupe-pge",
    kicker: "Guide 4e édition",
    title: "Groupe ISCAE & Cartographie PGE",
    summary: "Histoire depuis 1971, gouvernance, programmes et semestres S1 à S5.",
    Icon: Layers,
  },
  {
    id: "international-campus",
    kicker: "Ouverture & Vie étudiante",
    title: "21 Pays Partenaires & Campus",
    summary: "46 écoles partenaires recherchables, clubs ADEIC et résidence Casablanca.",
    Icon: Briefcase,
  },
  {
    id: "oral-temoignages",
    kicker: "50 % de la note",
    title: "Épreuve Orale & 52 Témoignages",
    summary: "Critères du jury et retours d'expérience d'étudiants PGE & Alumnis.",
    Icon: Users,
  },
];

/**
 * Vue minimaliste en verre dépoli (frosted glass) pour la page école ISCAE :
 * - Hero compact + 4 KPIs + barre défilante d'informations clés
 * - 6 tuiles cliquables (progressive disclosure : zéro mur de texte sur la page)
 * - Accès direct Aperçu PDF / Téléchargement des documents officiels
 * Chaque tuile ouvre une modale native <dialog closedby="any"> épurée et responsive.
 */
export default function IscaeConcoursOverview() {
  const [activeSheet, setActiveSheet] = useState(null);
  const [coefRef, setCoefRef] = useState("ref2021");
  const [progSubView, setProgSubView] = useState("syllabi");
  const [pdfPreview, setPdfPreview] = useState(null);

  const coefTableId = useId();
  const esTableId = useId();
  const passTableId = useId();

  const currentCoef = ISCAE_GUIDE.coefficients[coefRef] || ISCAE_GUIDE.coefficients.ref2021;
  const activeTileMeta = BENTO_TILES.find((t) => t.id === activeSheet);

  return (
    <section className="iscae-overview" aria-label="Présentation et modalités du concours ISCAE">
      {/* ── 1. HERO EN VERRE DÉPOLI + KPIs + BARRE DÉFILANTE ── */}
      <div className="iscae-glass-hero">
        <div className="iscae-glass-hero-top">
          <div className="iscae-kicker">
            <GraduationCap size={14} aria-hidden="true" />
            <span>Portail Concours &amp; Guide 4e édition</span>
          </div>
          <h2 className="iscae-title">{ISCAE_GUIDE.title}</h2>
          <p className="iscae-subtitle">
            {ISCAE_GUIDE.subtitle} — Cliquez sur une rubrique pour explorer les modalités, coefficients, programmes ou témoignages.
          </p>
        </div>

        <div className="iscae-kpi-grid">
          {ISCAE_GUIDE.keyStats.map((stat) => (
            <div key={stat.label} className="iscae-kpi">
              <span className="iscae-kpi-label">{stat.label}</span>
              <strong className="iscae-kpi-value">{stat.value}</strong>
              <span className="iscae-kpi-note">{stat.note}</span>
            </div>
          ))}
        </div>

        {/* Barre de texte défilante (pause au survol & respect prefers-reduced-motion) */}
        <div className="iscae-marquee" aria-label="Points clés du concours ISCAE">
          <div className="iscae-marquee-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((msg, i) => (
              <span key={i} className="iscae-marquee-item" aria-hidden={i >= TICKER_ITEMS.length}>
                <span className="iscae-marquee-dot" aria-hidden="true" />
                {msg}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── 2. GRILLE BENTO MINIMALISTE (CLIC POUR VISUALISER) ── */}
      <div className="iscae-bento-grid">
        {BENTO_TILES.map(({ id, kicker, title, summary, Icon }) => (
          <button
            key={id}
            type="button"
            className="iscae-bento-tile"
            onClick={() => {
              setActiveSheet(id);
              setProgSubView("syllabi");
            }}
          >
            <div className="iscae-bento-head">
              <span className="iscae-bento-icon" aria-hidden="true">
                <Icon size={18} />
              </span>
              <span className="iscae-bento-kicker">{kicker}</span>
            </div>
            <h3>{title}</h3>
            <p>{summary}</p>
            <span className="iscae-bento-cta">
              <span>Consulter</span>
              <ArrowRight size={14} aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      {/* ── 3. BARRE COMPACTE DOCUMENTS PDF OFFICIELS (APERÇU + TÉLÉCHARGEMENT) ── */}
      <div className="iscae-pdf-strip" role="region" aria-label="Documents PDF officiels ISCAE">
        <div className="iscae-pdf-strip-label">
          <FileText size={15} aria-hidden="true" />
          <span>Documents PDF officiels &amp; Guide complet</span>
        </div>
        <div className="iscae-pdf-strip-items">
          {ISCAE_PDF_CATALOG.officiel.map((doc) => (
            <div key={doc.id} className="iscae-pdf-chip">
              <span className="iscae-pdf-chip-title">{doc.title}</span>
              <div className="iscae-pdf-chip-actions">
                <button
                  type="button"
                  className="iscae-mini-btn iscae-mini-btn--primary"
                  onClick={() => setPdfPreview(doc)}
                >
                  <Eye size={13} aria-hidden="true" />
                  <span>Aperçu</span>
                </button>
                <a
                  href={doc.url}
                  download
                  className="iscae-mini-btn"
                  aria-label={`Télécharger ${doc.title}`}
                >
                  <Download size={13} aria-hidden="true" />
                  <span>PDF</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── MODALE EN VERRE DÉPOLI (OUVERTE AU CLIC SUR UNE TUILE) ── */}
      <IscaeGlassDialog
        open={Boolean(activeSheet)}
        onClose={() => setActiveSheet(null)}
        kicker={activeTileMeta?.kicker}
        title={activeTileMeta?.title || ""}
        subtitle={activeTileMeta?.summary}
        wide={activeSheet === "coefficients" || activeSheet === "international-campus" || activeSheet === "oral-temoignages"}
        headerActions={
          activeSheet === "deroulement" || activeSheet === "coefficients" || activeSheet === "programmes" ? (
            <button
              type="button"
              className="iscae-mini-btn iscae-mini-btn--primary"
              onClick={() => {
                setActiveSheet(null);
                setPdfPreview(ISCAE_PDF_CATALOG.officiel[0]);
              }}
            >
              <FileText size={13} aria-hidden="true" />
              <span>Notice PDF</span>
            </button>
          ) : (
            <button
              type="button"
              className="iscae-mini-btn iscae-mini-btn--primary"
              onClick={() => {
                setActiveSheet(null);
                setPdfPreview(ISCAE_PDF_CATALOG.officiel[1]);
              }}
            >
              <FileText size={13} aria-hidden="true" />
              <span>Guide PDF</span>
            </button>
          )
        }
      >
        {/* SHEET 1: DÉROULEMENT & VOIES D'ACCÈS */}
        {activeSheet === "deroulement" && (
          <div className="iscae-sheet-stack">
            <div className="iscae-sub-heading">Les 3 étapes du concours</div>
            <div className="iscae-steps-grid">
              {ISCAE_GUIDE.stages.map((stage) => (
                <article key={stage.number} className="iscae-soft-card">
                  <div className="iscae-step-top">
                    <span className="iscae-step-num">{stage.number}</span>
                    <span className="iscae-step-meta">{stage.meta}</span>
                  </div>
                  <h4>{stage.title}</h4>
                  <p>{stage.description}</p>
                </article>
              ))}
            </div>

            <div className="iscae-sub-heading">Voies d'accès et profils éligibles</div>
            <div className="iscae-two-col">
              {ISCAE_GUIDE.accessTracks.map((track) => (
                <article key={track.code} className="iscae-soft-card">
                  <span className="iscae-track-code">{track.code}</span>
                  <h4>{track.title}</h4>
                  <p className="iscae-track-audience">{track.audience}</p>
                  <p>{track.detail}</p>
                </article>
              ))}
            </div>

            <div className="iscae-notice" role="note">
              <AlertCircle size={16} aria-hidden="true" />
              <p>
                {ISCAE_GUIDE.disclaimer}{" "}
                <a href={ISCAE_GUIDE.officialUrl} target="_blank" rel="noreferrer" className="iscae-ext-link">
                  groupeiscae.ma <ExternalLink size={12} aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>
        )}

        {/* SHEET 2: COEFFICIENTS & BARÈME */}
        {activeSheet === "coefficients" && (
          <div className="iscae-sheet-stack">
            <div className="iscae-seg-bar" role="tablist" aria-label="Référentiel des coefficients">
              <button
                type="button"
                role="tab"
                aria-selected={coefRef === "ref2021"}
                className={`iscae-seg-btn ${coefRef === "ref2021" ? "is-active" : ""}`}
                onClick={() => setCoefRef("ref2021")}
              >
                {ISCAE_GUIDE.coefficients.ref2021.label}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={coefRef === "ref2017"}
                className={`iscae-seg-btn ${coefRef === "ref2017" ? "is-active" : ""}`}
                onClick={() => setCoefRef("ref2017")}
              >
                {ISCAE_GUIDE.coefficients.ref2017.label}
              </button>
            </div>

            <div className="iscae-table-wrap">
              <table className="iscae-table" aria-labelledby={coefTableId}>
                <caption id={coefTableId} className="sr-only">
                  {currentCoef.label} — Épreuves écrites, durées et coefficients par filière
                </caption>
                <thead>
                  <tr>
                    {currentCoef.columns.map((col, idx) => (
                      <th key={col} scope="col" className={idx >= 2 ? "num" : undefined}>
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentCoef.rows.map((row) => (
                    <tr key={row.name}>
                      <th scope="row">{row.name}</th>
                      <td data-label={currentCoef.columns[1]}>{row.duration}</td>
                      {row.values.map((val, idx) => (
                        <td
                          key={`${row.name}-${idx}`}
                          data-label={currentCoef.columns[idx + 2]}
                          className={`num ${val === "—" ? "coef-empty" : "coef-active"}`}
                        >
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th scope="row">{currentCoef.totals[0]}</th>
                    <td data-label={currentCoef.columns[1]}>{currentCoef.totals[1]}</td>
                    {currentCoef.totals.slice(2).map((val, idx) => (
                      <td
                        key={`total-${idx}`}
                        data-label={currentCoef.columns[idx + 2]}
                        className="num"
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                </tfoot>
              </table>
            </div>
            <p className="iscae-source-footnote">{currentCoef.footnote}</p>

            <div className="iscae-sub-heading">Barème officiel QCM Mathématiques &amp; Stratégie</div>
            <div className="iscae-scoring-pills">
              {ISCAE_GUIDE.scoring.rules.map((rule) => (
                <div key={rule.label} className={`iscae-score-pill tone-${rule.tone}`}>
                  <strong className="iscae-score-val">{rule.value}</strong>
                  <span className="iscae-score-lbl">{rule.label}</span>
                </div>
              ))}
            </div>
            <p className="iscae-lead-para" style={{ marginBottom: 0 }}>
              <Target size={15} style={{ verticalAlign: "-2px", marginRight: 6 }} aria-hidden="true" />
              {ISCAE_GUIDE.scoring.strategy}
            </p>
          </div>
        )}

        {/* SHEET 3: PROGRAMMES, SEUILS & CONSEILS */}
        {activeSheet === "programmes" && (
          <div className="iscae-sheet-stack">
            <div className="iscae-seg-bar" role="tablist" aria-label="Programmes, seuils et conseils">
              <button
                type="button"
                role="tab"
                aria-selected={progSubView === "syllabi"}
                className={`iscae-seg-btn ${progSubView === "syllabi" ? "is-active" : ""}`}
                onClick={() => setProgSubView("syllabi")}
              >
                Programmes officiels
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={progSubView === "thresholds"}
                className={`iscae-seg-btn ${progSubView === "thresholds" ? "is-active" : ""}`}
                onClick={() => setProgSubView("thresholds")}
              >
                Seuils 2020–2022
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={progSubView === "advice"}
                className={`iscae-seg-btn ${progSubView === "advice" ? "is-active" : ""}`}
                onClick={() => setProgSubView("advice")}
              >
                Conseils méthodologiques
              </button>
            </div>

            {progSubView === "syllabi" && (
              <div className="iscae-two-col">
                {ISCAE_GUIDE.syllabi.map((col) => (
                  <article key={col.title} className="iscae-soft-card">
                    <h4>{col.title}</h4>
                    <ul className="iscae-clean-list">
                      {col.items.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={14} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            )}

            {progSubView === "thresholds" && (
              <div className="iscae-sheet-stack">
                <p className="iscae-lead-para">
                  Les candidats CPGE (ECS, ECT, ECE) sont tous convoqués aux écrits sans seuil chiffré. Les moyennes ci-dessous sont indicatives pour les voies Enseignement Supérieur et Passerelle.
                </p>
                <div className="iscae-sub-heading">Enseignement Supérieur (Accès 1re année PGE)</div>
                <div className="iscae-table-wrap">
                  <table className="iscae-table" aria-labelledby={esTableId}>
                    <caption id={esTableId} className="sr-only">Seuils Enseignement Supérieur 2020–2022</caption>
                    <thead>
                      <tr>
                        <th scope="col">Origine académique</th>
                        <th scope="col" className="num">2020</th>
                        <th scope="col" className="num">2021</th>
                        <th scope="col" className="num">2022</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ISCAE_GUIDE.thresholds.es.map((row) => (
                        <tr key={row.source}>
                          <th scope="row">{row.source}</th>
                          <td data-label="2020" className="num">{row.y2020}</td>
                          <td data-label="2021" className="num">{row.y2021}</td>
                          <td data-label="2022" className="num">{row.y2022}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="iscae-sub-heading">Concours Passerelle (Accès 2e année PGE)</div>
                <div className="iscae-table-wrap">
                  <table className="iscae-table" aria-labelledby={passTableId}>
                    <caption id={passTableId} className="sr-only">Seuils Passerelle 2021–2022</caption>
                    <thead>
                      <tr>
                        <th scope="col">Diplôme d'origine</th>
                        <th scope="col" className="num">Sept. 2021</th>
                        <th scope="col" className="num">Sept. 2022</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ISCAE_GUIDE.thresholds.passerelle.map((row) => (
                        <tr key={row.source}>
                          <th scope="row">{row.source}</th>
                          <td data-label="Sept. 2021" className="num">{row.y2021}</td>
                          <td data-label="Sept. 2022" className="num">{row.y2022}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {progSubView === "advice" && (
              <div className="iscae-two-col">
                {ISCAE_GUIDE.adviceGroups.map((group) => (
                  <article key={group.title} className="iscae-soft-card">
                    <h4>{group.title}</h4>
                    <ul className="iscae-clean-list">
                      {group.items.map((item) => (
                        <li key={item}>
                          <ClipboardList size={14} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SHEETS 4, 5, 6: GUIDE 4e ÉDITION (LAZY-LOADED) */}
        {(activeSheet === "groupe-pge" ||
          activeSheet === "international-campus" ||
          activeSheet === "oral-temoignages") && (
          <Suspense
            fallback={
              <div className="iscae-notice">
                <BookOpen size={15} aria-hidden="true" />
                <p>Chargement du dossier…</p>
              </div>
            }
          >
            <IscaeSchoolGuideTabs section={activeSheet} />
          </Suspense>
        )}
      </IscaeGlassDialog>

      {/* ── VISIONNEUSE PDF INTÉGRÉE (AVEC TÉLÉCHARGEMENT) ── */}
      {pdfPreview && (
        <PdfPreviewModal
          title={pdfPreview.title}
          url={pdfPreview.url}
          docType="programme"
          allowDownload={true}
          onClose={() => setPdfPreview(null)}
        />
      )}
    </section>
  );
}
