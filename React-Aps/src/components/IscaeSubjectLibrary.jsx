import { useMemo, useState } from "react";
import {
  BookOpen,
  Calendar,
  ChevronDown,
  Download,
  Eye,
  FileText,
  Search,
  X,
} from "./Icon.jsx";
import { ISCAE_CULTURE_GENERALE } from "../data/iscae/iscaeCultureGenerale.js";
import { ISCAE_COMPTA_GESTION } from "../data/iscae/iscaeComptaGestion.js";
import { ISCAE_ECONOMIE } from "../data/iscae/iscaeEconomie.js";
import { ISCAE_ENGLISH_WRITING } from "../data/iscae/iscaeEnglishWriting.js";
import { ISCAE_PDF_CATALOG } from "../data/iscae/iscaePdfCatalog.js";
import { ISCAE_GUIDE } from "../data/iscaeGuideData.js";
import IscaeGlassDialog from "./IscaeGlassDialog.jsx";
import PdfPreviewModal from "./PdfPreviewModal.jsx";

function FormattedProse({ text }) {
  if (!text) return null;
  const blocks = text.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="iscae-prose">
      {blocks.map((block, i) => {
        if (block.startsWith("Grille de réponses QCM :")) {
          const rows = block
            .replace(/^Grille de réponses QCM\s*:\s*/i, "")
            .split("\n")
            .map((r) => r.trim())
            .filter(Boolean);
          return (
            <div key={i} className="iscae-qcm-key-box">
              <div className="iscae-qcm-key-title">Grille de réponses QCM</div>
              <div className="iscae-qcm-key-grid">
                {rows.flatMap((row) =>
                  row
                    .split("|")
                    .map((cell) => cell.trim())
                    .filter(Boolean)
                ).map((token, idx) => (
                  <span key={idx} className="iscae-qcm-key-pill">
                    {token}
                  </span>
                ))}
              </div>
            </div>
          );
        }

        const isHeading =
          block.length >= 4 &&
          block.length < 95 &&
          !/^[•·\-–—\*]+$/.test(block) &&
          (block === block.toUpperCase() ||
            /^(PARTIE|Introduction|Conclusion|Problématique|Plan|Dossier|Exercice|Sujet|Question|I+[\.\-\s]|1[\.\-\)]|2[\.\-\)]|3[\.\-\)]|Conseils méthodologiques)/i.test(
              block
            ));
        if (isHeading) {
          return (
            <h4 key={i} className="iscae-prose-heading">
              {block}
            </h4>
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
 * Tiroir minimaliste (fermé par défaut) listant les PDFs officiels d'une matière
 * avec Aperçu intégré + Téléchargement direct.
 */
function PdfShelfDrawer({ title, subtitle, items, onPreview }) {
  if (!items || items.length === 0) return null;
  return (
    <details className="iscae-glass-details">
      <summary className="iscae-glass-summary">
        <div className="iscae-glass-summary-left">
          <span className="iscae-bento-icon" aria-hidden="true">
            <FileText size={16} />
          </span>
          <div>
            <strong>{title}</strong>
            <span>{subtitle}</span>
          </div>
        </div>
        <div className="iscae-glass-summary-right">
          <span className="badge badge-success">{items.length} PDF</span>
          <ChevronDown size={17} className="iscae-chev" aria-hidden="true" />
        </div>
      </summary>
      <div className="iscae-glass-details-body">
        <div className="iscae-doc-rows">
          {items.map((doc) => (
            <div key={doc.id} className="iscae-doc-row">
              <div className="iscae-doc-row-info">
                <div className="iscae-doc-row-badges">
                  {doc.year && <span className="badge">{doc.year}</span>}
                  {doc.track && <span className="badge">{doc.track}</span>}
                </div>
                <h4>{doc.title}</h4>
              </div>
              <div className="iscae-doc-row-actions">
                <button
                  type="button"
                  className="iscae-mini-btn iscae-mini-btn--primary"
                  onClick={() => onPreview(doc)}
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
    </details>
  );
}

/**
 * Bibliothèque académique minimaliste en verre dépoli :
 * - Aucun mur de texte inline : chaque sujet est une ligne épurée avec
 *   [Lire] (modale verre dépoli) + [Aperçu PDF] (visionneuse intégrée) + [Télécharger PDF].
 * Modes :
 *  - "maths-pdfs"
 *  - "anglais-pdfs"
 *  - "culture-generale"
 *  - "comptabilite-gestion"
 *  - "economie"
 *  - "english-writing"
 */
export default function IscaeSubjectLibrary({ mode }) {
  const [trackFilter, setTrackFilter] = useState("all");
  const [domainFilter, setDomainFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [activeItem, setActiveItem] = useState(null);
  const [pdfPreview, setPdfPreview] = useState(null);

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

  // ── MODE : TIROIR PDF MATHÉMATIQUES ──
  if (mode === "maths-pdfs") {
    return (
      <div className="iscae-library" style={{ marginBottom: 22 }}>
        <PdfShelfDrawer
          title="Sujets officiels au format PDF (2011–2025)"
          subtitle="Visualiser directement sur le site ou télécharger les sujets originaux"
          items={ISCAE_PDF_CATALOG.maths}
          onPreview={(doc) => setPdfPreview(doc)}
        />
        {pdfPreview && (
          <PdfPreviewModal
            title={pdfPreview.title}
            url={pdfPreview.url}
            docType="programme"
            allowDownload={true}
            onClose={() => setPdfPreview(null)}
          />
        )}
      </div>
    );
  }

  // ── MODE : TIROIR PDF ANGLAIS ──
  if (mode === "anglais-pdfs") {
    return (
      <div className="iscae-library" style={{ marginBottom: 22 }}>
        <PdfShelfDrawer
          title="Épreuves & Recueils d'Anglais au format PDF (2012–2022)"
          subtitle="Scan officiel 2021 + 3 recueils corrigés complets (CPGE S/T & Enseignement Supérieur)"
          items={ISCAE_PDF_CATALOG.anglais}
          onPreview={(doc) => setPdfPreview(doc)}
        />
        {pdfPreview && (
          <PdfPreviewModal
            title={pdfPreview.title}
            url={pdfPreview.url}
            docType="programme"
            allowDownload={true}
            onClose={() => setPdfPreview(null)}
          />
        )}
      </div>
    );
  }

  // ── MODE : CULTURE GÉNÉRALE ──
  if (mode === "culture-generale") {
    return (
      <section className="iscae-library" aria-label="Annales corrigées de Culture générale ISCAE">
        <div className="iscae-glass-toolbar">
          <div className="iscae-toolbar-head">
            <div>
              <h3>Culture générale en langue française</h3>
              <p>
                {ISCAE_CULTURE_GENERALE.length} dissertations corrigées (2012–2022) · Cliquez sur un sujet pour lire le corrigé ou ouvrir le PDF.
              </p>
            </div>
            <div className="iscae-toolbar-pdfs">
              <button
                type="button"
                className="iscae-mini-btn iscae-mini-btn--primary"
                onClick={() => setPdfPreview(ISCAE_PDF_CATALOG.cultureGenerale[0])}
              >
                <Eye size={13} aria-hidden="true" />
                <span>Recueil complet PDF</span>
              </button>
              <a
                href={ISCAE_PDF_CATALOG.cultureGenerale[0].url}
                download
                className="iscae-mini-btn"
              >
                <Download size={13} aria-hidden="true" />
                <span>Télécharger</span>
              </a>
            </div>
          </div>

          <div className="iscae-controls-row">
            <label className="iscae-select-wrap">
              <span className="sr-only">Filtrer par filière</span>
              <select
                className="iscae-glass-select"
                value={trackFilter}
                onChange={(e) => setTrackFilter(e.target.value)}
              >
                <option value="all">Toutes les filières ({ISCAE_CULTURE_GENERALE.length})</option>
                <option value="S">CPGE Option S (ECS)</option>
                <option value="T">CPGE Option T (ECT)</option>
                <option value="C">CPGE Commun (2012–2019)</option>
              </select>
            </label>
            <div className="iscae-inline-search" style={{ flex: 1, marginBottom: 0 }}>
              <Search size={15} aria-hidden="true" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un thème ou une année (biosécurité, Tocqueville, 2021...)"
                aria-label="Rechercher dans Culture générale"
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Effacer">
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        <PdfShelfDrawer
          title="Dossiers de presse & Sujets scannés officiels (PDF)"
          subtitle="Sujet officiel 2021 (Le Monde Diplomatique) + Dossiers de presse 2013–2018"
          items={ISCAE_PDF_CATALOG.cultureGenerale}
          onPreview={(doc) => setPdfPreview(doc)}
        />

        <div className="iscae-doc-rows" style={{ marginTop: 14 }}>
          {cgFiltered.map((item) => (
            <article key={item.id} className="iscae-doc-row">
              <div className="iscae-doc-row-info">
                <div className="iscae-doc-row-badges">
                  <span className="badge badge-success">
                    <Calendar size={11} /> {item.year}
                  </span>
                  <span className="badge">{item.track}</span>
                  <span className="badge">{item.wordCount} mots</span>
                </div>
                <h4>{item.title}</h4>
                <p className="iscae-doc-row-sub">{item.prompt}</p>
              </div>
              <div className="iscae-doc-row-actions">
                <button
                  type="button"
                  className="iscae-mini-btn iscae-mini-btn--primary"
                  onClick={() => setActiveItem({ kind: "cg", data: item })}
                >
                  <BookOpen size={13} aria-hidden="true" />
                  <span>Lire</span>
                </button>
                {item.pdfUrl && (
                  <>
                    <button
                      type="button"
                      className="iscae-mini-btn"
                      onClick={() => setPdfPreview({ title: item.title, url: item.pdfUrl })}
                      aria-label={`Aperçu PDF : ${item.title}`}
                    >
                      <Eye size={13} aria-hidden="true" />
                      <span>PDF</span>
                    </button>
                    <a
                      href={item.pdfUrl}
                      download
                      className="iscae-mini-btn iscae-mini-btn--icon"
                      aria-label={`Télécharger le PDF : ${item.title}`}
                    >
                      <Download size={13} aria-hidden="true" />
                    </a>
                  </>
                )}
              </div>
            </article>
          ))}
          {cgFiltered.length === 0 && (
            <p className="ak-empty">Aucun sujet ne correspond à cette recherche.</p>
          )}
        </div>

        <IscaeGlassDialog
          open={activeItem?.kind === "cg"}
          onClose={() => setActiveItem(null)}
          kicker={activeItem ? `Culture générale · ${activeItem.data.year} · ${activeItem.data.track}` : ""}
          title={activeItem?.data.title || ""}
          subtitle={activeItem?.data.author}
          headerActions={
            activeItem?.data.pdfUrl && (
              <>
                <button
                  type="button"
                  className="iscae-mini-btn iscae-mini-btn--primary"
                  onClick={() => {
                    const d = activeItem.data;
                    setActiveItem(null);
                    setPdfPreview({ title: d.title, url: d.pdfUrl });
                  }}
                >
                  <Eye size={13} aria-hidden="true" />
                  <span>PDF</span>
                </button>
                <a href={activeItem.data.pdfUrl} download className="iscae-mini-btn">
                  <Download size={13} aria-hidden="true" />
                </a>
              </>
            )
          }
        >
          {activeItem?.kind === "cg" && (
            <div className="iscae-sheet-stack">
              <div className="iscae-support-box" style={{ marginTop: 0 }}>
                <div className="iscae-support-label">
                  <FileText size={14} aria-hidden="true" />
                  <span>Intitulé du sujet</span>
                </div>
                <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.6 }}>
                  {activeItem.data.prompt}
                </p>
              </div>

              {activeItem.data.supportText && (
                <details className="iscae-glass-details">
                  <summary className="iscae-glass-summary">
                    <div className="iscae-glass-summary-left">
                      <strong>Texte officiel d'appui (Le Monde Diplomatique)</strong>
                    </div>
                    <ChevronDown size={16} className="iscae-chev" aria-hidden="true" />
                  </summary>
                  <div className="iscae-glass-details-body">
                    <FormattedProse text={activeItem.data.supportText} />
                  </div>
                </details>
              )}

              <div className="iscae-reader-prose-wrap">
                <FormattedProse text={activeItem.data.solutionText} />
              </div>
            </div>
          )}
        </IscaeGlassDialog>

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

  // ── MODE : COMPTABILITÉ – GESTION & INFORMATIQUE ──
  if (mode === "comptabilite-gestion") {
    return (
      <section className="iscae-library" aria-label="Annales corrigées de Comptabilité et Gestion ISCAE">
        <div className="iscae-glass-toolbar">
          <div className="iscae-toolbar-head">
            <div>
              <h3>Comptabilité, Gestion &amp; Informatique</h3>
              <p>
                {ISCAE_COMPTA_GESTION.length} sessions corrigées (2012–2022 CPGE &amp; 2017–2019 ES) · Vue structurée + PDF téléchargeables.
              </p>
            </div>
            <div className="iscae-toolbar-pdfs">
              <button
                type="button"
                className="iscae-mini-btn iscae-mini-btn--primary"
                onClick={() => setPdfPreview(ISCAE_PDF_CATALOG.compta[0])}
              >
                <Eye size={13} aria-hidden="true" />
                <span>Recueil complet PDF</span>
              </button>
              <a
                href={ISCAE_PDF_CATALOG.compta[0].url}
                download
                className="iscae-mini-btn"
              >
                <Download size={13} aria-hidden="true" />
                <span>Télécharger</span>
              </a>
            </div>
          </div>

          <div className="iscae-controls-row">
            <label className="iscae-select-wrap">
              <span className="sr-only">Filtrer par filière</span>
              <select
                className="iscae-glass-select"
                value={trackFilter}
                onChange={(e) => setTrackFilter(e.target.value)}
              >
                <option value="all">Toutes les filières ({ISCAE_COMPTA_GESTION.length})</option>
                <option value="CPGE">CPGE Option T (ECT)</option>
                <option value="ES">Enseignement Supérieur</option>
              </select>
            </label>

            <label className="iscae-select-wrap">
              <span className="sr-only">Filtrer par domaine</span>
              <select
                className="iscae-glass-select"
                value={domainFilter}
                onChange={(e) => setDomainFilter(e.target.value)}
              >
                <option value="all">Tous les domaines</option>
                <option value="Management & Gestion">Management &amp; Gestion</option>
                <option value="Comptabilité Générale">Comptabilité Générale</option>
                <option value="Comptabilité Analytique">Comptabilité Analytique</option>
                <option value="Informatique de gestion">Informatique de gestion</option>
              </select>
            </label>

            <div className="iscae-inline-search" style={{ flex: 1, marginBottom: 0 }}>
              <Search size={15} aria-hidden="true" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cas MaroCuir, Aqua Maroc, Merise, TVA, provisions..."
                aria-label="Rechercher dans Comptabilité et Gestion"
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Effacer">
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="iscae-doc-rows" style={{ marginTop: 14 }}>
          {comptaFiltered.map((item) => (
            <article key={item.id} className="iscae-doc-row">
              <div className="iscae-doc-row-info">
                <div className="iscae-doc-row-badges">
                  <span className="badge badge-success">
                    <Calendar size={11} /> {item.year}
                  </span>
                  <span className="badge">{item.track}</span>
                  {item.domains.slice(0, 2).map((d) => (
                    <span key={d} className="badge">
                      {d}
                    </span>
                  ))}
                </div>
                <h4>{item.title}</h4>
                <p className="iscae-doc-row-sub">Corrigé : {item.authors}</p>
              </div>
              <div className="iscae-doc-row-actions">
                <button
                  type="button"
                  className="iscae-mini-btn iscae-mini-btn--primary"
                  onClick={() => setActiveItem({ kind: "compta", data: item })}
                >
                  <BookOpen size={13} aria-hidden="true" />
                  <span>Lire</span>
                </button>
                {item.pdfUrl && (
                  <>
                    <button
                      type="button"
                      className="iscae-mini-btn"
                      onClick={() => setPdfPreview({ title: item.title, url: item.pdfUrl })}
                      aria-label={`Aperçu PDF : ${item.title}`}
                    >
                      <Eye size={13} aria-hidden="true" />
                      <span>PDF</span>
                    </button>
                    <a
                      href={item.pdfUrl}
                      download
                      className="iscae-mini-btn iscae-mini-btn--icon"
                      aria-label={`Télécharger le PDF : ${item.title}`}
                    >
                      <Download size={13} aria-hidden="true" />
                    </a>
                  </>
                )}
              </div>
            </article>
          ))}
          {comptaFiltered.length === 0 && (
            <p className="ak-empty">Aucun corrigé ne correspond à ces filtres.</p>
          )}
        </div>

        <IscaeGlassDialog
          open={activeItem?.kind === "compta"}
          onClose={() => setActiveItem(null)}
          kicker={activeItem ? `Comptabilité – Gestion · ${activeItem.data.year} · ${activeItem.data.track}` : ""}
          title={activeItem?.data.title || ""}
          subtitle={activeItem ? `Corrigé : ${activeItem.data.authors} (Guide p. ${activeItem.data.pages})` : ""}
          wide
          headerActions={
            activeItem?.data.pdfUrl && (
              <>
                <button
                  type="button"
                  className="iscae-mini-btn iscae-mini-btn--primary"
                  onClick={() => {
                    const d = activeItem.data;
                    setActiveItem(null);
                    setPdfPreview({ title: d.title, url: d.pdfUrl });
                  }}
                >
                  <Eye size={13} aria-hidden="true" />
                  <span>PDF</span>
                </button>
                <a href={activeItem.data.pdfUrl} download className="iscae-mini-btn">
                  <Download size={13} aria-hidden="true" />
                </a>
              </>
            )
          }
        >
          {activeItem?.kind === "compta" && (
            <div className="iscae-reader-prose-wrap">
              <FormattedProse text={activeItem.data.content} />
            </div>
          )}
        </IscaeGlassDialog>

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

  // ── MODE : ÉCONOMIE ──
  if (mode === "economie") {
    const otherCol = ISCAE_GUIDE.syllabi?.find((s) => s.title.toLowerCase().includes("autres"));
    const ecoProg = otherCol?.items?.find((item) => item.toLowerCase().includes("économie"));

    return (
      <section className="iscae-library" aria-label="Annales corrigées d'Économie ISCAE">
        <div className="iscae-glass-toolbar">
          <div className="iscae-toolbar-head">
            <div>
              <h3>Économie — Enseignement Supérieur &amp; ECE</h3>
              <p>
                {ISCAE_ECONOMIE.length} annales corrigées (2017–2019), méthodologie officielle de la question de synthèse et PDF téléchargeables.
              </p>
            </div>
            <div className="iscae-toolbar-pdfs">
              <button
                type="button"
                className="iscae-mini-btn iscae-mini-btn--primary"
                onClick={() => setPdfPreview(ISCAE_PDF_CATALOG.economie[0])}
              >
                <Eye size={13} aria-hidden="true" />
                <span>Recueil complet PDF</span>
              </button>
              <a
                href={ISCAE_PDF_CATALOG.economie[0].url}
                download
                className="iscae-mini-btn"
              >
                <Download size={13} aria-hidden="true" />
                <span>Télécharger</span>
              </a>
            </div>
          </div>
          {ecoProg && (
            <p className="iscae-toolbar-prog">
              <strong>Programme officiel :</strong> {ecoProg.replace(/^Économie\s*:\s*/i, "")}
            </p>
          )}
        </div>

        <div className="iscae-doc-rows" style={{ marginTop: 14 }}>
          {ISCAE_ECONOMIE.map((item) => (
            <article key={item.id} className="iscae-doc-row">
              <div className="iscae-doc-row-info">
                <div className="iscae-doc-row-badges">
                  <span className="badge badge-success">
                    <Calendar size={11} /> {item.year}
                  </span>
                  <span className="badge">{item.track}</span>
                </div>
                <h4>{item.title}</h4>
                <p className="iscae-doc-row-sub">Proposé par : {item.authors}</p>
              </div>
              <div className="iscae-doc-row-actions">
                <button
                  type="button"
                  className="iscae-mini-btn iscae-mini-btn--primary"
                  onClick={() => setActiveItem({ kind: "eco", data: item })}
                >
                  <BookOpen size={13} aria-hidden="true" />
                  <span>Lire</span>
                </button>
                {item.pdfUrl && (
                  <>
                    <button
                      type="button"
                      className="iscae-mini-btn"
                      onClick={() => setPdfPreview({ title: item.title, url: item.pdfUrl })}
                      aria-label={`Aperçu PDF : ${item.title}`}
                    >
                      <Eye size={13} aria-hidden="true" />
                      <span>PDF</span>
                    </button>
                    <a
                      href={item.pdfUrl}
                      download
                      className="iscae-mini-btn iscae-mini-btn--icon"
                      aria-label={`Télécharger le PDF : ${item.title}`}
                    >
                      <Download size={13} aria-hidden="true" />
                    </a>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>

        <IscaeGlassDialog
          open={activeItem?.kind === "eco"}
          onClose={() => setActiveItem(null)}
          kicker={activeItem ? `Économie · ${activeItem.data.year} · ${activeItem.data.track}` : ""}
          title={activeItem?.data.title || ""}
          subtitle={activeItem ? `Proposé par : ${activeItem.data.authors}` : ""}
          headerActions={
            activeItem?.data.pdfUrl && (
              <>
                <button
                  type="button"
                  className="iscae-mini-btn iscae-mini-btn--primary"
                  onClick={() => {
                    const d = activeItem.data;
                    setActiveItem(null);
                    setPdfPreview({ title: d.title, url: d.pdfUrl });
                  }}
                >
                  <Eye size={13} aria-hidden="true" />
                  <span>PDF</span>
                </button>
                <a href={activeItem.data.pdfUrl} download className="iscae-mini-btn">
                  <Download size={13} aria-hidden="true" />
                </a>
              </>
            )
          }
        >
          {activeItem?.kind === "eco" && (
            <div className="iscae-reader-prose-wrap">
              <FormattedProse text={activeItem.data.content} />
            </div>
          )}
        </IscaeGlassDialog>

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

  // ── MODE : ANGLAIS WRITING PROMPTS (TIROIR COMPACT) ──
  if (mode === "english-writing") {
    return (
      <section className="iscae-library" style={{ marginTop: 24 }} aria-label="Sujets Writing Anglais ISCAE">
        <details className="iscae-glass-details">
          <summary className="iscae-glass-summary">
            <div className="iscae-glass-summary-left">
              <span className="iscae-bento-icon" aria-hidden="true">
                <BookOpen size={16} />
              </span>
              <div>
                <strong>Sujets officiels de rédaction — Section Writing (2012–2019)</strong>
                <span>Cliquez pour ouvrir les 10 sujets officiels (CPGE &amp; Enseignement Supérieur)</span>
              </div>
            </div>
            <div className="iscae-glass-summary-right">
              <span className="badge badge-success">{ISCAE_ENGLISH_WRITING.length} sujets</span>
              <ChevronDown size={17} className="iscae-chev" aria-hidden="true" />
            </div>
          </summary>
          <div className="iscae-glass-details-body">
            <div className="iscae-doc-rows">
              {ISCAE_ENGLISH_WRITING.map((wp) => (
                <div key={wp.key} className="iscae-doc-row">
                  <div className="iscae-doc-row-info">
                    <div className="iscae-doc-row-badges">
                      <span className="badge badge-success">{wp.year}</span>
                      <span className="badge">{wp.track}</span>
                    </div>
                    <h4>{wp.title} — Writing Section</h4>
                  </div>
                  <div className="iscae-doc-row-actions">
                    <button
                      type="button"
                      className="iscae-mini-btn iscae-mini-btn--primary"
                      onClick={() => setActiveItem({ kind: "writing", data: wp })}
                    >
                      <BookOpen size={13} aria-hidden="true" />
                      <span>Voir le sujet</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </details>

        <IscaeGlassDialog
          open={activeItem?.kind === "writing"}
          onClose={() => setActiveItem(null)}
          kicker={activeItem ? `Anglais Writing · ${activeItem.data.year} · ${activeItem.data.track}` : ""}
          title={activeItem ? `${activeItem.data.title} — Writing` : ""}
        >
          {activeItem?.kind === "writing" && (
            <div className="iscae-reader-prose-wrap">
              <FormattedProse text={activeItem.data.text} />
            </div>
          )}
        </IscaeGlassDialog>
      </section>
    );
  }

  return null;
}
