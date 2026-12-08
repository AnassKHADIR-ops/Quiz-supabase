import { useMemo, useState } from "react";
import { Award, CheckCircle2, Search, X } from "./Icon.jsx";
import { ISCAE_SCHOOL_EXTENDED } from "../data/iscae/iscaeSchoolExtended.js";

/**
 * Contenu structuré (chargé à la demande) pour les 3 modales du Guide 4e édition :
 * - section="groupe-pge"           : Histoire, Gouvernance, Programmes & Cartographie PGE S1–S5
 * - section="international-campus" : 21 pays partenaires (recherche) + Vie associative & Résidence
 * - section="oral-temoignages"     : Attentes de l'oral + 52 témoignages filtrables
 */
export default function IscaeSchoolGuideTabs({ section }) {
  const data = ISCAE_SCHOOL_EXTENDED;
  const [subView, setSubView] = useState("overview");
  const [activeSem, setActiveSem] = useState(0);
  const [partnerQuery, setPartnerQuery] = useState("");
  const [testFilter, setTestFilter] = useState("all");
  const [testQuery, setTestQuery] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  const filteredPartners = useMemo(() => {
    const q = partnerQuery.trim().toLowerCase();
    if (!q) return data.partnersByCountry;
    return data.partnersByCountry
      .map((entry) => {
        if (entry.country.toLowerCase().includes(q)) return entry;
        const matching = entry.institutions.filter((inst) => inst.toLowerCase().includes(q));
        return matching.length > 0 ? { ...entry, institutions: matching } : null;
      })
      .filter(Boolean);
  }, [data.partnersByCountry, partnerQuery]);

  const filteredTestimonials = useMemo(() => {
    const q = testQuery.trim().toLowerCase();
    return data.testimonials.filter((t) => {
      if (testFilter === "etudiant" && t.category !== "etudiant") return false;
      if (testFilter === "alumni" && t.category !== "alumni") return false;
      if (testFilter === "cpge" && !t.trackTag.toLowerCase().includes("cpge")) return false;
      if (testFilter === "lfg" && !t.trackTag.toLowerCase().includes("lfg")) return false;
      if (testFilter === "es" && !t.trackTag.toLowerCase().includes("es")) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.promo.toLowerCase().includes(q) ||
        (t.role || "").toLowerCase().includes(q) ||
        t.trackTag.toLowerCase().includes(q) ||
        t.fullText.toLowerCase().includes(q)
      );
    });
  }, [data.testimonials, testFilter, testQuery]);

  // ── SECTION 1 : GROUPE ISCAE & CARTOGRAPHIE PGE ──
  if (section === "groupe-pge") {
    const currentSem = data.pgeCurriculum[activeSem] || data.pgeCurriculum[0];
    return (
      <div className="iscae-sheet-stack">
        <div className="iscae-seg-bar" role="tablist" aria-label="Sous-sections Groupe ISCAE">
          <button
            type="button"
            role="tab"
            aria-selected={subView === "overview"}
            className={`iscae-seg-btn ${subView === "overview" ? "is-active" : ""}`}
            onClick={() => setSubView("overview")}
          >
            Présentation &amp; Programmes
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subView === "curriculum"}
            className={`iscae-seg-btn ${subView === "curriculum" ? "is-active" : ""}`}
            onClick={() => setSubView("curriculum")}
          >
            Cartographie PGE (S1–S5)
          </button>
        </div>

        {subView === "overview" ? (
          <div className="iscae-sheet-stack">
            <p className="iscae-lead-para">{data.presentation.summary}</p>

            <div className="iscae-sub-heading">Repères historiques</div>
            <div className="iscae-milestone-grid">
              {data.presentation.milestones.map((m) => (
                <article key={m.year} className="iscae-soft-card">
                  <span className="iscae-year-pill">{m.year}</span>
                  <h4>{m.label}</h4>
                  <p>{m.detail}</p>
                </article>
              ))}
            </div>

            <div className="iscae-sub-heading">Formations &amp; Passerelles</div>
            <div className="iscae-two-col">
              {data.presentation.programGroups.map((pg) => (
                <article key={pg.category} className="iscae-soft-card">
                  <h4>{pg.category}</h4>
                  <ul className="iscae-clean-list">
                    {pg.items.map((item, i) => (
                      <li key={i}>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="iscae-sub-heading">Gouvernance &amp; Campus</div>
            <div className="iscae-two-col">
              {data.presentation.governance.map((g) => (
                <article key={g.role} className="iscae-soft-card iscae-soft-card--compact">
                  <h4>{g.role}</h4>
                  <p>{g.detail}</p>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="iscae-sheet-stack">
            <p className="iscae-lead-para">
              Tronc commun sur les semestres 1 à 3, pré-spécialisation M1 au semestre 4, puis filières Marketing, Finance d'Entreprise ou Audit &amp; Contrôle de Gestion au semestre 5.
            </p>
            <div className="iscae-scroller-row" role="group" aria-label="Sélectionner un semestre">
              {data.pgeCurriculum.map((sem, idx) => (
                <button
                  key={sem.semester}
                  type="button"
                  className={`iscae-pill-btn ${activeSem === idx ? "is-active" : ""}`}
                  onClick={() => setActiveSem(idx)}
                >
                  {sem.semester}
                </button>
              ))}
            </div>
            {currentSem && (
              <div className="iscae-curriculum-grid">
                {currentSem.groups.map((grp, idx) => (
                  <article key={`${currentSem.semester}-${idx}`} className="iscae-soft-card">
                    <h4 className="iscae-module-title">{grp.title}</h4>
                    <ul className="iscae-bullet-list">
                      {grp.items.map((item, j) => (
                        <li key={j}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // ── SECTION 2 : INTERNATIONAL (21 PAYS) & CAMPUS ──
  if (section === "international-campus") {
    return (
      <div className="iscae-sheet-stack">
        <div className="iscae-seg-bar" role="tablist" aria-label="International et Vie de campus">
          <button
            type="button"
            role="tab"
            aria-selected={subView === "overview"}
            className={`iscae-seg-btn ${subView === "overview" ? "is-active" : ""}`}
            onClick={() => setSubView("overview")}
          >
            Partenaires internationaux (21 pays)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subView === "campus"}
            className={`iscae-seg-btn ${subView === "campus" ? "is-active" : ""}`}
            onClick={() => setSubView("campus")}
          >
            Vie associative &amp; Résidence
          </button>
        </div>

        {subView === "overview" ? (
          <div className="iscae-sheet-stack">
            {data.partnersHighlights?.length > 0 && (
              <div className="iscae-highlight-strip">
                {data.partnersHighlights.map((h, i) => (
                  <span key={i} className="iscae-highlight-chip">
                    <Award size={14} aria-hidden="true" />
                    {h}
                  </span>
                ))}
              </div>
            )}
            <div className="iscae-inline-search">
              <Search size={15} aria-hidden="true" />
              <input
                type="text"
                value={partnerQuery}
                onChange={(e) => setPartnerQuery(e.target.value)}
                placeholder="Filtrer par pays ou école (France, ESCP, Canada, SKEMA, Chine...)"
                aria-label="Filtrer les partenaires internationaux"
              />
              {partnerQuery && (
                <button type="button" onClick={() => setPartnerQuery("")} aria-label="Effacer">
                  <X size={14} />
                </button>
              )}
            </div>
            <div className="iscae-partner-grid">
              {filteredPartners.map((entry) => (
                <article key={entry.country} className="iscae-soft-card iscae-soft-card--compact">
                  <div className="iscae-partner-head">
                    <h4>{entry.country}</h4>
                    <span className="badge">{entry.institutions.length}</span>
                  </div>
                  <ul className="iscae-bullet-list">
                    {entry.institutions.map((inst, idx) => (
                      <li key={idx}>{inst}</li>
                    ))}
                  </ul>
                </article>
              ))}
              {filteredPartners.length === 0 && (
                <p className="ak-empty">Aucun partenaire ne correspond à cette recherche.</p>
              )}
            </div>
          </div>
        ) : (
          <div className="iscae-sheet-stack">
            <div className="iscae-sub-heading">Associations &amp; Clubs étudiants</div>
            <div className="iscae-two-col">
              {data.studentLife.clubs.map((club) => (
                <article key={club.name} className="iscae-soft-card">
                  <div className="iscae-partner-head">
                    <h4>{club.name}</h4>
                    <span className="badge">{club.tag}</span>
                  </div>
                  <p>{club.detail}</p>
                </article>
              ))}
            </div>

            <div className="iscae-sub-heading">Hébergement sur campus</div>
            <article className="iscae-soft-card">
              <h4>{data.studentLife.residence.title}</h4>
              <p>{data.studentLife.residence.detail}</p>
            </article>
          </div>
        )}
      </div>
    );
  }

  // ── SECTION 3 : ÉPREUVE ORALE & 52 TÉMOIGNAGES ──
  if (section === "oral-temoignages") {
    return (
      <div className="iscae-sheet-stack">
        <div className="iscae-seg-bar" role="tablist" aria-label="Oral et Témoignages">
          <button
            type="button"
            role="tab"
            aria-selected={subView === "overview"}
            className={`iscae-seg-btn ${subView === "overview" ? "is-active" : ""}`}
            onClick={() => setSubView("overview")}
          >
            Attentes de l'épreuve orale
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subView === "testimonials"}
            className={`iscae-seg-btn ${subView === "testimonials" ? "is-active" : ""}`}
            onClick={() => setSubView("testimonials")}
          >
            Témoignages ({data.testimonials.length})
          </button>
        </div>

        {subView === "overview" ? (
          <div className="iscae-sheet-stack">
            <p className="iscae-lead-para">{data.oralStructured.intro}</p>
            <div className="iscae-two-col">
              <article className="iscae-soft-card">
                <h4>Objectifs de l'entretien</h4>
                <ul className="iscae-clean-list">
                  {data.oralStructured.objectives.map((item, i) => (
                    <li key={i}>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
              <article className="iscae-soft-card">
                <h4>Principes et critères d'évaluation</h4>
                <ul className="iscae-clean-list">
                  {data.oralStructured.criteria.map((item, i) => (
                    <li key={i}>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        ) : (
          <div className="iscae-sheet-stack">
            <div className="iscae-controls-row">
              <label className="iscae-select-wrap">
                <span className="sr-only">Filtrer par profil</span>
                <select
                  className="iscae-glass-select"
                  value={testFilter}
                  onChange={(e) => setTestFilter(e.target.value)}
                >
                  <option value="all">Tous les profils ({data.testimonials.length})</option>
                  <option value="etudiant">Étudiants PGE (23)</option>
                  <option value="alumni">Alumnis ISCAE (29)</option>
                  <option value="cpge">Parcours CPGE (ECS / ECT)</option>
                  <option value="lfg">LFG / Post-Bac</option>
                  <option value="es">Enseignement Supérieur / Passerelle</option>
                </select>
              </label>

              <div className="iscae-inline-search" style={{ flex: 1, marginBottom: 0 }}>
                <Search size={15} aria-hidden="true" />
                <input
                  type="text"
                  value={testQuery}
                  onChange={(e) => setTestQuery(e.target.value)}
                  placeholder="Rechercher un profil, une entreprise, ECS, ECT, Audit..."
                  aria-label="Rechercher dans les témoignages"
                />
                {testQuery && (
                  <button type="button" onClick={() => setTestQuery("")} aria-label="Effacer">
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            <p className="iscae-result-count">
              {filteredTestimonials.length} témoignage{filteredTestimonials.length > 1 ? "s" : ""}
            </p>

            <div className="iscae-testimonial-grid">
              {filteredTestimonials.map((item) => {
                const isOpen = expandedId === item.id;
                return (
                  <article key={item.id} className="iscae-soft-card iscae-testimonial-card">
                    <div className="iscae-testimonial-top">
                      <div>
                        <h4>{item.name}</h4>
                        <span className="iscae-testimonial-promo">{item.promo}</span>
                        {item.role && <span className="iscae-testimonial-role">{item.role}</span>}
                      </div>
                      <span className="badge">{item.trackTag}</span>
                    </div>
                    {isOpen ? (
                      <div className="iscae-prose">
                        {item.fullText.split(/\n{2,}/).map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>
                    ) : (
                      <p className="iscae-testimonial-excerpt">{item.excerpt}</p>
                    )}
                    <button
                      type="button"
                      className="iscae-read-toggle"
                      onClick={() => setExpandedId(isOpen ? null : item.id)}
                    >
                      {isOpen ? "Réduire" : "Lire le témoignage complet"}
                    </button>
                  </article>
                );
              })}
              {filteredTestimonials.length === 0 && (
                <p className="ak-empty">Aucun témoignage ne correspond à ces critères.</p>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
}
