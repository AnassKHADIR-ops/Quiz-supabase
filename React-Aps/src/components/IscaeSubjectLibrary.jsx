import { useMemo, useState } from "react";
import {
  AlertCircle,
  BookOpen,
  Calendar,
  ChevronDown,
  FileText,
  Search,
  X,
} from "./Icon.jsx";
import { ISCAE_CULTURE_GENERALE } from "../data/iscae/iscaeCultureGenerale.js";
import { ISCAE_COMPTA_GESTION } from "../data/iscae/iscaeComptaGestion.js";
import { ISCAE_ECONOMIE } from "../data/iscae/iscaeEconomie.js";
import { ISCAE_ENGLISH_WRITING } from "../data/iscae/iscaeEnglishWriting.js";
import { ISCAE_GUIDE } from "../data/iscaeGuideData.js";

function FormattedBlocks({ text }) {
  if (!text) return null;
  const blocks = text.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="iscae-prose">
      {blocks.map((block, i) => {
        const isHeading =
          block.length >= 4 &&
          block.length < 95 &&
          !/^[•·\-–—\*]+$/.test(block) &&
          (block === block.toUpperCase() ||
            /^(Introduction|Conclusion|Problématique|Plan|Dossier|Partie|Exercice|Sujet|Question|I+[\.\-\s]|1[\.\-\)]|2[\.\-\)]|3[\.\-\)]|Conseils méthodologiques)/i.test(
              block
            ));
        if (isHeading) {
          return (
            <h5 key={i} className="iscae-prose-heading">
              {block}
            </h5>
          );
        }
        return (
          <p key={i} style={{ whiteSpace: "pre-line" }}>
            {block}
          </p>
        );
      })}
    </div>
  );
}

/**
 * Bibliothèque académique structurée pour les épreuves rédigées et corrigées
 * du Concours Groupe ISCAE (issues du Guide du Préparationnaire 4e édition + annales officielles) :
 *  - mode="culture-generale"
 *  - mode="comptabilite-gestion"
 *  - mode="economie"
 *  - mode="english-writing"
 */
export default function IscaeSubjectLibrary({ mode }) {
  const [trackFilter, setTrackFilter] = useState("all");
  const [domainFilter, setDomainFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(null);

  // ── MODE 1 : CULTURE GÉNÉRALE (13 dissertations corrigées 2012–2022) ──
  const cgFiltered = useMemo(() => {
    if (mode !== "culture-generale") return [];
    const q = query.trim().toLowerCase();
    return ISCAE_CULTURE_GENERALE.filter((item) => {
      if (trackFilter === "S" && !item.track.includes("Option S")) return false;
      if (trackFilter === "T" && !item.track.includes("Option T")) return false;
      if (trackFilter === "C" && !item.track.includes("Commun")) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.prompt.toLowerCase().includes(q) ||
        String(item.year).includes(q) ||
        item.solutionText.toLowerCase().includes(q)
      );
    });
  }, [mode, trackFilter, query]);

  // ── MODE 2 : COMPTABILITÉ – GESTION & INFORMATIQUE (13 annales 2012–2022) ──
  const comptaFiltered = useMemo(() => {
    if (mode !== "comptabilite-gestion") return [];
    const q = query.trim().toLowerCase();
    return ISCAE_COMPTA_GESTION.filter((item) => {
      if (trackFilter === "CPGE" && !item.track.includes("CPGE")) return false;
      if (trackFilter === "ES" && !item.track.includes("Enseignement")) return false;
      if (domainFilter !== "all" && !item.domains.includes(domainFilter)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.authors.toLowerCase().includes(q) ||
        String(item.year).includes(q) ||
        item.content.toLowerCase().includes(q)
      );
    });
  }, [mode, trackFilter, domainFilter, query]);

  if (mode === "culture-generale") {
    return (
      <section className="iscae-library" aria-label="Annales corrigées de Culture générale ISCAE">
        <div className="iscae-notice" role="note" style={{ marginBottom: 20 }}>
          <BookOpen size={16} aria-hidden="true" />
          <p>
            <strong>Culture générale en langue française (CPGE ECS &amp; ECT — Coef. 2, 1 h 30) :</strong>{" "}
            {ISCAE_CULTURE_GENERALE.length} dissertations et sujets corrigés intégraux (sessions 2012 à 2022) issus du Guide du Préparationnaire ISCAE (4e édition) et des annales officielles.
          </p>
        </div>

        <div className="iscae-filter-bar">
          <div className="iscae-pill-row" role="group" aria-label="Filtrer par filière">
            {[
              { id: "all", label: `Toutes (${ISCAE_CULTURE_GENERALE.length})` },
              { id: "S", label: "Option S (ECS)" },
              { id: "T", label: "Option T (ECT)" },
              { id: "C", label: "CPGE Commun (2012–2019)" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                className={`iscae-pill-btn ${trackFilter === f.id ? "is-active" : ""}`}
                onClick={() => setTrackFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="iscae-inline-search" style={{ marginBottom: 0 }}>
            <Search size={15} aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un thème, une année (biosécurité, Tocqueville, mondialisation, 2021...)"
              aria-label="Rechercher dans les sujets de Culture générale"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Effacer">
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="iscae-reader-list">
          {cgFiltered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <article key={item.id} className={`iscae-reader-card ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="iscae-reader-head"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <div className="iscae-reader-meta-col">
                    <div className="iscae-reader-badges">
                      <span className="badge badge-success">
                        <Calendar size={11} /> {item.year}
                      </span>
                      <span className="badge">{item.track}</span>
                      <span className="badge">{item.wordCount} mots</span>
                    </div>
                    <h4>{item.title}</h4>
                    <p className="iscae-reader-prompt">{item.prompt}</p>
                    <span className="iscae-reader-author">{item.author}</span>
                  </div>
                  <ChevronDown size={18} className="iscae-reader-chev" aria-hidden="true" />
                </button>

                {isOpen && (
                  <div className="iscae-reader-body">
                    {item.supportText && (
                      <div className="iscae-support-box">
                        <div className="iscae-support-label">
                          <FileText size={14} aria-hidden="true" />
                          <span>Texte officiel d'appui</span>
                        </div>
                        <FormattedBlocks text={item.supportText} />
                      </div>
                    )}
                    <div className="iscae-solution-box">
                      <div className="iscae-solution-label">Corrigé rédigé complet</div>
                      <FormattedBlocks text={item.solutionText} />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
          {cgFiltered.length === 0 && (
            <p className="ak-empty">Aucun sujet de Culture générale ne correspond à cette recherche.</p>
          )}
        </div>
      </section>
    );
  }

  if (mode === "comptabilite-gestion") {
    return (
      <section className="iscae-library" aria-label="Annales corrigées de Comptabilité et Gestion ISCAE">
        <div className="iscae-notice" role="note" style={{ marginBottom: 20 }}>
          <BookOpen size={16} aria-hidden="true" />
          <p>
            <strong>Comptabilité – Gestion &amp; Informatique (CPGE ECT &amp; Enseignement Supérieur — Coef. 2, 2 h) :</strong>{" "}
            {ISCAE_COMPTA_GESTION.length} sessions corrigées (2012–2022 CPGE &amp; 2017–2019 ES) par des Experts-Comptables et professeurs du Groupe ISCAE (Management, Comptabilité générale/analytique, Algorithmique &amp; Merise).
          </p>
        </div>

        <div className="iscae-filter-bar">
          <div className="iscae-pill-row" role="group" aria-label="Filtrer par filière">
            {[
              { id: "all", label: `Toutes (${ISCAE_COMPTA_GESTION.length})` },
              { id: "CPGE", label: "CPGE Option T (ECT)" },
              { id: "ES", label: "Enseignement Supérieur" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                className={`iscae-pill-btn ${trackFilter === f.id ? "is-active" : ""}`}
                onClick={() => setTrackFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="iscae-pill-row" role="group" aria-label="Filtrer par domaine">
            {["all", "Management & Gestion", "Comptabilité Générale", "Comptabilité Analytique", "Informatique de gestion"].map((dom) => (
              <button
                key={dom}
                type="button"
                className={`iscae-pill-btn iscae-pill-btn--sm ${domainFilter === dom ? "is-active" : ""}`}
                onClick={() => setDomainFilter(dom)}
              >
                {dom === "all" ? "Tous les domaines" : dom}
              </button>
            ))}
          </div>

          <div className="iscae-inline-search" style={{ marginBottom: 0 }}>
            <Search size={15} aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un cas ou une notion (MaroCuir, Aqua Maroc, Merise, TVA, provisions...)"
              aria-label="Rechercher dans les corrigés de Comptabilité et Gestion"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Effacer">
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="iscae-reader-list">
          {comptaFiltered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <article key={item.id} className={`iscae-reader-card ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="iscae-reader-head"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <div className="iscae-reader-meta-col">
                    <div className="iscae-reader-badges">
                      <span className="badge badge-success">
                        <Calendar size={11} /> {item.year}
                      </span>
                      <span className="badge">{item.track}</span>
                      {item.domains.map((d) => (
                        <span key={d} className="badge">
                          {d}
                        </span>
                      ))}
                    </div>
                    <h4>{item.title}</h4>
                    <span className="iscae-reader-author">Corrigé : {item.authors}</span>
                  </div>
                  <ChevronDown size={18} className="iscae-reader-chev" aria-hidden="true" />
                </button>

                {isOpen && (
                  <div className="iscae-reader-body">
                    <div className="iscae-solution-box">
                      <div className="iscae-solution-label">Corrigé détaillé (Guide p. {item.pages})</div>
                      <FormattedBlocks text={item.content} />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
          {comptaFiltered.length === 0 && (
            <p className="ak-empty">Aucun corrigé ne correspond à ces filtres.</p>
          )}
        </div>
      </section>
    );
  }

  if (mode === "economie") {
    const otherCol = ISCAE_GUIDE.syllabi?.find((s) =>
      s.title.toLowerCase().includes("autres")
    );
    const ecoProg = otherCol?.items?.find((item) =>
      item.toLowerCase().includes("économie")
    );
    return (
      <section className="iscae-library" aria-label="Annales corrigées d'Économie ISCAE">
        <div className="iscae-notice" role="note" style={{ marginBottom: 20 }}>
          <BookOpen size={16} aria-hidden="true" />
          <p>
            <strong>Économie (Enseignement Supérieur / ECE — Coef. 2, 1 h) :</strong>{" "}
            {ISCAE_ECONOMIE.length} annales corrigées détaillées (sessions 2017, 2018 et 2019) accompagnées des conseils méthodologiques officiels pour la question de synthèse.
          </p>
        </div>

        {ecoProg && (
          <div className="iscae-ext-card" style={{ marginBottom: 20 }}>
            <h4>Programme officiel de l'épreuve d'Économie</h4>
            <p style={{ margin: 0, color: "var(--text-muted)", lineHeight: 1.6 }}>{ecoProg}</p>
          </div>
        )}

        <div className="iscae-reader-list">
          {ISCAE_ECONOMIE.map((item) => {
            const isOpen = openId === item.id || (openId === null && item.year === 2019);
            return (
              <article key={item.id} className={`iscae-reader-card ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="iscae-reader-head"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? "__none__" : item.id)}
                >
                  <div className="iscae-reader-meta-col">
                    <div className="iscae-reader-badges">
                      <span className="badge badge-success">
                        <Calendar size={11} /> {item.year}
                      </span>
                      <span className="badge">{item.track}</span>
                    </div>
                    <h4>{item.title}</h4>
                    <span className="iscae-reader-author">Proposé par : {item.authors}</span>
                  </div>
                  <ChevronDown size={18} className="iscae-reader-chev" aria-hidden="true" />
                </button>

                {isOpen && (
                  <div className="iscae-reader-body">
                    <div className="iscae-solution-box">
                      <div className="iscae-solution-label">Corrigé détaillé (Guide p. {item.pages})</div>
                      <FormattedBlocks text={item.content} />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  if (mode === "english-writing") {
    return (
      <section className="iscae-library" style={{ marginTop: 28 }} aria-label="Sujets de rédaction Writing Anglais ISCAE">
        <div className="ak-sep">
          <div className="ak-sep-l">
            <span className="ak-sep-dot" aria-hidden="true" />
            Sujets officiels de rédaction — Section Writing (2012–2019)
          </div>
          <div className="ak-sep-line" />
        </div>

        <div className="iscae-notice" role="note" style={{ marginBottom: 16 }}>
          <AlertCircle size={16} aria-hidden="true" />
          <p>
            En complément des QCM ci-dessus (Reading, Structure &amp; Vocabulary), certaines sessions comportent une épreuve de rédaction courte (<strong>Writing</strong>, 250–300 mots) sur un sujet d'actualité économique ou sociétale.
          </p>
        </div>

        <div className="iscae-reader-list">
          {ISCAE_ENGLISH_WRITING.map((wp) => {
            const isOpen = openId === wp.key;
            return (
              <article key={wp.key} className={`iscae-reader-card ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="iscae-reader-head"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : wp.key)}
                >
                  <div className="iscae-reader-meta-col">
                    <div className="iscae-reader-badges">
                      <span className="badge badge-success">
                        <Calendar size={11} /> {wp.year}
                      </span>
                      <span className="badge">{wp.track}</span>
                    </div>
                    <h4>{wp.title} — Writing Section</h4>
                  </div>
                  <ChevronDown size={18} className="iscae-reader-chev" aria-hidden="true" />
                </button>
                {isOpen && (
                  <div className="iscae-reader-body">
                    <div className="iscae-support-box">
                      <FormattedBlocks text={wp.text} />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  return null;
}
