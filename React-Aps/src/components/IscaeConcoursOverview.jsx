import { lazy, Suspense, useId, useState } from "react";
import {
  AlertCircle,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  GraduationCap,
  Layers,
  Target,
  TrendingUp,
} from "./Icon.jsx";
import { ISCAE_GUIDE } from "../data/iscaeGuideData.js";

const IscaeSchoolGuideTabs = lazy(() => import("./IscaeSchoolGuideTabs.jsx"));

/**
 * Vue éditoriale complète du Concours Groupe ISCAE :
 * présentation, voies d'accès, déroulement en 3 étapes, coefficients (2021 / 2017–2018),
 * barème QCM +2/−1/0, programmes, seuils historiques et conseils méthodologiques.
 * Design académique épuré, sans émoticônes, tables responsives (@container) et
 * accordéons natifs <details> accessibles.
 */
export default function IscaeConcoursOverview() {
  const [coefRef, setCoefRef] = useState("ref2021");
  const coefTableId = useId();
  const esTableId = useId();
  const passTableId = useId();

  const currentCoef = ISCAE_GUIDE.coefficients[coefRef] || ISCAE_GUIDE.coefficients.ref2021;

  return (
    <section className="iscae-overview" aria-label="Présentation et modalités du concours ISCAE">
      {/* ── En-tête éditorial & chiffres clés ── */}
      <div className="iscae-intro-card">
        <div className="iscae-intro-head">
          <div className="iscae-kicker">
            <GraduationCap size={15} aria-hidden="true" />
            <span>Guide officiel &amp; Modalités du concours</span>
          </div>
          <h2 className="iscae-title">{ISCAE_GUIDE.title}</h2>
          <p className="iscae-subtitle">{ISCAE_GUIDE.subtitle}</p>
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

        <div className="iscae-notice" role="note">
          <AlertCircle size={16} aria-hidden="true" />
          <p>
            {ISCAE_GUIDE.disclaimer}{" "}
            <a
              href={ISCAE_GUIDE.officialUrl}
              target="_blank"
              rel="noreferrer"
              className="iscae-ext-link"
            >
              groupeiscae.ma <ExternalLink size={12} aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>

      {/* ── Déroulement en 3 étapes ── */}
      <div className="ak-sep">
        <div className="ak-sep-l">
          <span className="ak-sep-dot" aria-hidden="true" />
          Déroulement du concours (3 étapes)
        </div>
        <div className="ak-sep-line" />
      </div>

      <div className="iscae-steps-grid">
        {ISCAE_GUIDE.stages.map((stage) => (
          <article key={stage.number} className="iscae-step-card">
            <div className="iscae-step-top">
              <span className="iscae-step-num">{stage.number}</span>
              <span className="iscae-step-meta">{stage.meta}</span>
            </div>
            <h3>{stage.title}</h3>
            <p>{stage.description}</p>
          </article>
        ))}
      </div>

      {/* ── Voies d'accès ── */}
      <div className="ak-sep">
        <div className="ak-sep-l">
          <span className="ak-sep-dot" aria-hidden="true" />
          Voies d'accès et profils éligibles
        </div>
        <div className="ak-sep-line" />
      </div>

      <div className="iscae-tracks-grid">
        {ISCAE_GUIDE.accessTracks.map((track) => (
          <article key={track.code} className="iscae-track-card">
            <span className="iscae-track-code">{track.code}</span>
            <h3>{track.title}</h3>
            <p className="iscae-track-audience">{track.audience}</p>
            <p className="iscae-track-detail">{track.detail}</p>
          </article>
        ))}
      </div>

      {/* ── Épreuves, durées et coefficients ── */}
      <div className="ak-sep">
        <div className="ak-sep-l">
          <span className="ak-sep-dot" aria-hidden="true" />
          Épreuves écrites, durées et coefficients
        </div>
        <div className="ak-sep-line" />
      </div>

      <div className="iscae-panel">
        <div className="iscae-panel-header">
          <div>
            <h3 id={coefTableId} className="iscae-panel-title">
              <Award size={17} aria-hidden="true" />
              <span>Répartition par filière</span>
            </h3>
            <p className="iscae-panel-sub">
              Comparez le tableau indicatif récent (2021) et le repère historique (2017–2018).
            </p>
          </div>
          <div className="iscae-segmented" role="group" aria-label="Choisir la période de référence des coefficients">
            <button
              type="button"
              className={coefRef === "ref2021" ? "active" : ""}
              aria-pressed={coefRef === "ref2021"}
              onClick={() => setCoefRef("ref2021")}
            >
              Repère 2021 (Guide 2023)
            </button>
            <button
              type="button"
              className={coefRef === "ref2017" ? "active" : ""}
              aria-pressed={coefRef === "ref2017"}
              onClick={() => setCoefRef("ref2017")}
            >
              Notice 2017–2018
            </button>
          </div>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby={coefTableId}
          className="iscae-table-wrap"
        >
          <table className="iscae-table">
            <thead>
              <tr>
                {currentCoef.columns.map((col, idx) => (
                  <th key={col} scope="col" className={idx > 0 ? "num" : ""}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentCoef.rows.map((row) => (
                <tr key={row.name}>
                  <th scope="row">{row.name}</th>
                  <td data-label={currentCoef.columns[1]} className="num">
                    {row.duration}
                  </td>
                  {row.values.map((val, i) => (
                    <td
                      key={`${row.name}-${i}`}
                      data-label={currentCoef.columns[i + 2]}
                      className={`num ${val !== "—" ? "coef-active" : "coef-empty"}`}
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
                {currentCoef.totals.slice(1).map((val, i) => (
                  <td
                    key={`tot-${i}`}
                    data-label={currentCoef.columns[i + 1]}
                    className="num"
                  >
                    {val}
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>

        <p className="iscae-panel-footnote">{currentCoef.footnote}</p>
      </div>

      {/* ── Barème QCM & Stratégie ── */}
      <div className="iscae-scoring-card">
        <div className="iscae-scoring-left">
          <div className="iscae-scoring-heading">
            <Target size={17} aria-hidden="true" />
            <h3>Barème QCM Mathématiques et stratégie de réponse</h3>
          </div>
          <p>{ISCAE_GUIDE.scoring.strategy}</p>
        </div>
        <div className="iscae-scoring-pills" aria-label="Barème officiel par question">
          {ISCAE_GUIDE.scoring.rules.map((r) => (
            <div key={r.label} className={`iscae-score-pill tone-${r.tone}`}>
              <span className="iscae-score-val">{r.value}</span>
              <span className="iscae-score-lbl">{r.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Accordéons natifs accessibles : Programmes, Seuils, Conseils ── */}
      <div className="iscae-accordion-group" aria-label="Programmes, seuils historiques et conseils de préparation">
        <details className="iscae-details">
          <summary className="iscae-summary">
            <span className="iscae-summary-main">
              <BookOpen size={16} aria-hidden="true" />
              <span>Programmes officiels des épreuves (Mathématiques I, II et autres matières)</span>
            </span>
            <span className="iscae-summary-tag">3 volets</span>
          </summary>
          <div className="iscae-details-body">
            <div className="iscae-syllabi-grid">
              {ISCAE_GUIDE.syllabi.map((syl) => (
                <div key={syl.title} className="iscae-syllabus-col">
                  <h4>{syl.title}</h4>
                  <ul>
                    {syl.items.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </details>

        <details className="iscae-details">
          <summary className="iscae-summary">
            <span className="iscae-summary-main">
              <TrendingUp size={16} aria-hidden="true" />
              <span>Seuils historiques de présélection (Enseignement Supérieur &amp; Passerelle, 2020–2022)</span>
            </span>
            <span className="iscae-summary-tag">Indicatifs</span>
          </summary>
          <div className="iscae-details-body">
            <p className="iscae-details-lead">
              Les candidats CPGE (ECS, ECE, ECT) sont présélectionnés d'office. Les seuils ci-dessous concernent les dossiers Enseignement Supérieur (Bac+2) et Passerelle (Bac+3).
            </p>
            <div className="iscae-thresholds-stack">
              <div>
                <h4 id={esTableId} className="iscae-subtable-title">
                  Accès en 1re année PGE — Enseignement Supérieur (moyennes semestrielles)
                </h4>
                <div tabIndex={0} role="region" aria-labelledby={esTableId} className="iscae-table-wrap">
                  <table className="iscae-table">
                    <thead>
                      <tr>
                        <th scope="col">Provenance</th>
                        <th scope="col" className="num">Juil. 2020 (3 sem.)</th>
                        <th scope="col" className="num">Sept. 2021 (4 sem.)</th>
                        <th scope="col" className="num">Sept. 2022 (4 sem.)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ISCAE_GUIDE.thresholds.es.map((row) => (
                        <tr key={row.source}>
                          <th scope="row">{row.source}</th>
                          <td data-label="Juil. 2020" className="num">{row.y2020}</td>
                          <td data-label="Sept. 2021" className="num">{row.y2021}</td>
                          <td data-label="Sept. 2022" className="num">{row.y2022}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h4 id={passTableId} className="iscae-subtable-title">
                  Concours Passerelle — Accès direct en 2e année PGE (6 semestres)
                </h4>
                <div tabIndex={0} role="region" aria-labelledby={passTableId} className="iscae-table-wrap">
                  <table className="iscae-table">
                    <thead>
                      <tr>
                        <th scope="col">Provenance</th>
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
            </div>
          </div>
        </details>

        <details className="iscae-details" open>
          <summary className="iscae-summary">
            <span className="iscae-summary-main">
              <ClipboardList size={16} aria-hidden="true" />
              <span>Conseils de préparation — Écrits QCM et entretien oral</span>
            </span>
            <span className="iscae-summary-tag">Méthodologie</span>
          </summary>
          <div className="iscae-details-body">
            <div className="iscae-syllabi-grid">
              {ISCAE_GUIDE.adviceGroups.map((group) => (
                <div key={group.title} className="iscae-syllabus-col">
                  <h4>{group.title}</h4>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>
                        <Layers size={14} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </details>
      </div>

      <Suspense
        fallback={
          <div className="iscae-notice" style={{ marginTop: 18 }}>
            <BookOpen size={15} aria-hidden="true" />
            <p>Chargement du dossier complet Groupe ISCAE (programmes, partenaires et témoignages)…</p>
          </div>
        }
      >
        <IscaeSchoolGuideTabs />
      </Suspense>
    </section>
  );
}
