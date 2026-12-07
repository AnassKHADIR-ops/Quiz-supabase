import { useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  Layers,
  Search,
  Users,
  X,
} from "./Icon.jsx";
import { ISCAE_SCHOOL_EXTENDED } from "../data/iscae/iscaeSchoolExtended.js";

const TABS = [
  { id: "presentation", label: "Présentation & Programmes", Icon: GraduationCap },
  { id: "curriculum", label: "Cartographie PGE (S1–S5)", Icon: Layers },
  { id: "partners", label: "Partenaires internationaux", Icon: Briefcase },
  { id: "campus", label: "Vie associative & Résidence", Icon: BookOpen },
  { id: "oral", label: "Oral & Témoignages (52)", Icon: Users },
];

const TESTIMONIAL_FILTERS = [
  { id: "all", label: "Tous (52)" },
  { id: "etudiant", label: "Étudiants PGE (23)" },
  { id: "alumni", label: "Alumnis (29)" },
  { id: "cpge", label: "Parcours CPGE" },
  { id: "lfg", label: "LFG / Post-Bac" },
  { id: "es", label: "ES / Passerelle" },
];

function ParagraphBlock({ text }) {
  if (!text) return null;
  const paragraphs = text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return (
    <div className="iscae-prose">
      {paragraphs.map((p, idx) => (
        <p key={idx}>{p}</p>
      ))}
    </div>
  );
}

export default function IscaeSchoolGuideTabs() {
  const [activeTab, setActiveTab] = useState("presentation");
  const [activeSem, setActiveSem] = useState(0);
  const [partnerQuery, setPartnerQuery] = useState("");
  const [testFilter, setTestFilter] = useState("all");
  const [testQuery, setTestQuery] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  const data = ISCAE_SCHOOL_EXTENDED;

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

  const currentSem = data.pgeCurriculum[activeSem] || data.pgeCurriculum[0];

  return (
    <div className="iscae-guide-ext">
      <div className="ak-sep">
        <div className="ak-sep-l">
          <span className="ak-sep-dot" aria-hidden="true" />
          Dossier complet Groupe ISCAE — Guide du Préparationnaire (4e édition)
        </div>
        <div className="ak-sep-line" />
      </div>

      <div className="iscae-tabs-shell">
        <div className="iscae-tablist" role="tablist" aria-label="Dossier complet Groupe ISCAE">
          {TABS.map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`iscae-tab-btn ${active ? "is-active" : ""}`}
                onClick={() => setActiveTab(id)}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="iscae-tab-panel" role="tabpanel">
          {/* TAB 1: PRÉSENTATION & PROGRAMMES */}
          {activeTab === "presentation" && (
            <div className="iscae-ext-grid">
              <article className="iscae-ext-card">
                <h4>Le Groupe ISCAE</h4>
                <ParagraphBlock text={data.presentation.about} />
              </article>
              <article className="iscae-ext-card">
                <h4>Historique et objectifs (depuis 1971)</h4>
                <ParagraphBlock text={data.presentation.history} />
              </article>
              <article className="iscae-ext-card">
                <h4>Gouvernance et direction</h4>
                <ParagraphBlock text={data.presentation.governance} />
              </article>
              <article className="iscae-ext-card">
                <h4>Programmes proposés et passerelles</h4>
                <ParagraphBlock text={data.presentation.programs} />
              </article>
            </div>
          )}

          {/* TAB 2: CARTOGRAPHIE DES MATIÈRES PGE */}
          {activeTab === "curriculum" && (
            <div>
              <p className="iscae-ext-lead">
                Architecture pédagogique du Programme Grande École (tronc commun S1–S3, pré-spécialisation M1 au S4 et filières Marketing, Finance d'Entreprise ou Audit &amp; Contrôle de Gestion au S5).
              </p>
              <div className="iscae-pill-row" role="group" aria-label="Semestres du PGE">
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
                    <article key={`${currentSem.semester}-${idx}`} className="iscae-curriculum-card">
                      <h5>{grp.title}</h5>
                      <ul>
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

          {/* TAB 3: PARTENAIRES ACADÉMIQUES INTERNATIONAUX */}
          {activeTab === "partners" && (
            <div>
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
                  type="search"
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
                  <article key={entry.country} className="iscae-partner-card">
                    <div className="iscae-partner-head">
                      <h5>{entry.country}</h5>
                      <span className="badge">{entry.institutions.length}</span>
                    </div>
                    <ul>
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
          )}

          {/* TAB 4: VIE ASSOCIATIVE & RÉSIDENCE */}
          {activeTab === "campus" && (
            <div className="iscae-ext-grid">
              <article className="iscae-ext-card">
                <h4>Vie associative et clubs (ADEIC, Enactus, BDA, Clubs)</h4>
                <ParagraphBlock text={data.studentLife.clubs} />
              </article>
              <article className="iscae-ext-card">
                <h4>Résidence universitaire — Campus ISCAE Casablanca</h4>
                <ParagraphBlock text={data.studentLife.residence} />
              </article>
            </div>
          )}

          {/* TAB 5: ORAL & TÉMOIGNAGES */}
          {activeTab === "oral" && (
            <div>
              <article className="iscae-ext-card" style={{ marginBottom: 18 }}>
                <h4>L'épreuve orale du concours — Objectifs et attentes du jury</h4>
                <ParagraphBlock text={data.oralDetailed} />
              </article>

              <div className="iscae-filter-bar">
                <div className="iscae-pill-row" role="group" aria-label="Filtrer les témoignages">
                  {TESTIMONIAL_FILTERS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className={`iscae-pill-btn ${testFilter === f.id ? "is-active" : ""}`}
                      onClick={() => setTestFilter(f.id)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <div className="iscae-inline-search" style={{ marginBottom: 0 }}>
                  <Search size={15} aria-hidden="true" />
                  <input
                    type="search"
                    value={testQuery}
                    onChange={(e) => setTestQuery(e.target.value)}
                    placeholder="Rechercher un profil, une entreprise, une filière (ECS, ECT, Audit, Consulting...)"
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
                {filteredTestimonials.length} témoignage{filteredTestimonials.length > 1 ? "s" : ""} affiché{filteredTestimonials.length > 1 ? "s" : ""}
              </p>

              <div className="iscae-testimonial-grid">
                {filteredTestimonials.map((item) => {
                  const isOpen = expandedId === item.id;
                  return (
                    <article key={item.id} className="iscae-testimonial-card">
                      <div className="iscae-testimonial-top">
                        <div>
                          <h5>{item.name}</h5>
                          <span className="iscae-testimonial-promo">{item.promo}</span>
                          {item.role && <span className="iscae-testimonial-role">{item.role}</span>}
                        </div>
                        <span className="badge">{item.trackTag}</span>
                      </div>
                      {isOpen ? (
                        <ParagraphBlock text={item.fullText} />
                      ) : (
                        <p className="iscae-testimonial-excerpt">{item.excerpt}</p>
                      )}
                      <button
                        type="button"
                        className="iscae-read-toggle"
                        onClick={() => setExpandedId(isOpen ? null : item.id)}
                      >
                        {isOpen ? "Réduire le témoignage" : "Lire le témoignage complet"}
                      </button>
                    </article>
                  );
                })}
                {filteredTestimonials.length === 0 && (
                  <p className="ak-empty">Aucun témoignage ne correspond aux critères sélectionnés.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="iscae-source-footnote">{data.sourceNote}</p>
    </div>
  );
}
