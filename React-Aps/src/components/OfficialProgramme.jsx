import { useEffect, useId, useMemo, useRef, useState } from "react";
import MathText from "./MathText.jsx";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FileText,
  GraduationCap,
  Search,
  Sparkles,
  X,
} from "./Icon.jsx";
import { stripAccents } from "../utils/academicUtils.js";

/**
 * Sous-partie individuelle d'une section officielle (accordéon natif <details> animé).
 */
function ProgrammePartieCard({ partie, index, defaultOpen }) {
  const contenus = Array.isArray(partie?.contenus) ? partie.contenus : [];
  const capacites = Array.isArray(partie?.capacites) ? partie.capacites : [];

  return (
    <details className="ak-prog-partie" open={defaultOpen}>
      <summary className="ak-prog-partie-sum">
        <span className="ak-prog-partie-num" aria-hidden="true">
          {index + 1 < 10 ? `0${index + 1}` : index + 1}
        </span>
        <span className="ak-prog-partie-title">
          <MathText text={partie.titre} />
        </span>
        <span className="ak-prog-partie-meta">
          {contenus.length} notion{contenus.length > 1 ? "s" : ""}
        </span>
        <ChevronDown size={15} className="ak-prog-chev" aria-hidden="true" />
      </summary>

      <div className="ak-prog-partie-body">
        {contenus.length > 0 && (
          <div className="ak-prog-col">
            <div className="ak-prog-col-label">
              <BookOpen size={12} aria-hidden="true" />
              <span>Contenus exigibles</span>
            </div>
            <ul className="ak-prog-list">
              {contenus.map((item, idx) => (
                <li key={idx} className="ak-prog-li">
                  <span className="ak-prog-dot" aria-hidden="true" />
                  <span className="ak-prog-li-txt">
                    <MathText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {capacites.length > 0 && (
          <div className="ak-prog-col ak-prog-col-cap">
            <div className="ak-prog-col-label is-cap">
              <CheckCircle2 size={12} aria-hidden="true" />
              <span>Capacités attendues &amp; précisions</span>
            </div>
            <ul className="ak-prog-list">
              {capacites.map((item, idx) => (
                <li key={idx} className="ak-prog-li">
                  <span className="ak-prog-dot is-cap" aria-hidden="true" />
                  <span className="ak-prog-li-txt">
                    <MathText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </details>
  );
}

/**
 * Bloc d'une section officielle (utilisé dans le panneau de chapitre et dans la modale de filière).
 */
function ProgrammeSectionBlock({ section, defaultExpandParties = false }) {
  const parties = Array.isArray(section?.parties) ? section.parties : [];
  const horsProgramme = Array.isArray(section?.horsProgramme)
    ? section.horsProgramme.filter(Boolean)
    : [];

  return (
    <div className="ak-prog-section">
      <div className="ak-prog-sec-head">
        {section.period && <span className="ak-prog-period-pill">{section.period}</span>}
        <h4 className="ak-prog-sec-title">
          <MathText text={section.titre} />
        </h4>
      </div>

      {section.resume && (
        <p className="ak-prog-resume">
          <MathText text={section.resume} />
        </p>
      )}

      {horsProgramme.length > 0 && (
        <div className="ak-prog-hp-box" role="note" aria-label="Limites et éléments hors programme">
          <div className="ak-prog-hp-head">
            <AlertCircle size={13} aria-hidden="true" />
            <span>Limites &amp; Hors programme officiel</span>
          </div>
          <ul className="ak-prog-hp-list">
            {horsProgramme.map((hp, i) => (
              <li key={i}>
                <MathText text={hp} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {parties.length > 0 && (
        <div className="ak-prog-parties">
          {parties.map((pt, idx) => (
            <ProgrammePartieCard
              key={`${section.id}-${idx}`}
              partie={pt}
              index={idx}
              defaultOpen={defaultExpandParties || parties.length <= 2 || idx === 0}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Panneau fluide du programme officiel intégré à l'intérieur d'un chapitre.
 * Animé par CSS grid-template-rows (0fr -> 1fr) + opacité douce.
 */
export function ChapterProgrammePanel({
  programme,
  branchNom,
  open,
  onOpenPdf,
  onOpenFullProgramme,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.inert = !open;
  }, [open]);

  if (!programme || !Array.isArray(programme.sections) || programme.sections.length === 0) {
    return null;
  }

  const totalParties = programme.sections.reduce(
    (sum, s) => sum + (Array.isArray(s.parties) ? s.parties.length : 0),
    0
  );

  return (
    <div
      ref={containerRef}
      className={`ak-prog-drawer ${open ? "open" : ""}`}
      aria-hidden={!open}
    >
      <div className="ak-prog-drawer-clip">
        <section className="ak-prog-panel" aria-label="Éléments du programme officiel">
          <div className="ak-prog-panel-head">
            <div className="ak-prog-panel-id">
              <span className="ak-prog-icon-badge" aria-hidden="true">
                <ClipboardList size={15} />
              </span>
              <div className="ak-prog-panel-titles">
                <span className="ak-prog-kicker">
                  Programme Officiel Marocain · {branchNom}
                </span>
                <span className="ak-prog-sub">
                  {totalParties === 0
                    ? "Repère officiel du programme marocain"
                    : programme.sections.length > 1
                    ? `${programme.sections.length} rubriques officielles · ${totalParties} axes d'étude`
                    : `${totalParties} axe${totalParties > 1 ? "s" : ""} officiel${totalParties > 1 ? "s" : ""} du programme`}
                </span>
              </div>
            </div>

            <div className="ak-prog-panel-actions">
              {onOpenFullProgramme && (
                <button
                  type="button"
                  className="ak-prog-action-btn"
                  onClick={onOpenFullProgramme}
                >
                  <GraduationCap size={13} aria-hidden="true" />
                  <span>Tout le programme {branchNom}</span>
                </button>
              )}
              {programme.pdfUrl && onOpenPdf && (
                <button
                  type="button"
                  className="ak-prog-action-btn is-pdf"
                  onClick={() =>
                    onOpenPdf({
                      url: programme.pdfUrl,
                      title: programme.branchTitle || `Programme officiel ${branchNom}`,
                      docType: "programme",
                      allowDownload: true,
                    })
                  }
                >
                  <FileText size={13} aria-hidden="true" />
                  <span>PDF Officiel</span>
                </button>
              )}
            </div>
          </div>

          <div className="ak-prog-sections-stack">
            {programme.sections.map((sec) => (
              <ProgrammeSectionBlock key={sec.id} section={sec} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/**
 * Modale native (<dialog closedby="any">) présentant l'intégralité du programme officiel
 * de la filière sélectionnée, avec filtre par période, recherche instantanée et accès PDF.
 */
export function BranchProgrammeDialog({
  open,
  onClose,
  branchNom,
  programme,
  onOpenPdf,
}) {
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const titleId = useId();

  const [periodFilter, setPeriodFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [expandAll, setExpandAll] = useState(false);

  // Reset filters when opening a different branch
  useEffect(() => {
    if (open) {
      setPeriodFilter("all");
      setQuery("");
      setExpandAll(false);
    }
  }, [open, branchNom]);

  // Native <dialog> showModal() + Safari pointer light-dismiss fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    if (!dialog.open && typeof dialog.showModal === "function") {
      try {
        dialog.showModal();
      } catch {
        // Ignore if already open
      }
    }

    const handleClose = () => {
      dialog.returnValue = "";
      if (dialog.open) return;
      onCloseRef.current?.();
    };
    dialog.addEventListener("close", handleClose);

    let handleDown = null;
    let handleUp = null;
    if (typeof HTMLDialogElement !== "undefined" && !("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      handleDown = (e) => {
        pressedOutside = isOutside(e);
      };
      handleUp = (e) => {
        if (pressedOutside && isOutside(e) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", handleDown);
      dialog.addEventListener("pointerup", handleUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (handleDown) dialog.removeEventListener("pointerdown", handleDown);
      if (handleUp) dialog.removeEventListener("pointerup", handleUp);
      if (dialog.open) {
        try {
          dialog.close();
        } catch {
          // Ignore
        }
      }
    };
  }, [open]);

  const sections = useMemo(
    () => (Array.isArray(programme?.sections) ? programme.sections : []),
    [programme]
  );

  const periods = useMemo(() => {
    const set = new Set();
    sections.forEach((s) => {
      if (s.period) set.add(s.period);
    });
    return Array.from(set);
  }, [sections]);

  const filteredSections = useMemo(() => {
    const q = stripAccents(query).trim();
    return sections.filter((sec) => {
      if (periodFilter !== "all" && sec.period !== periodFilter) return false;
      if (!q) return true;
      const blob = stripAccents(
        [
          sec.titre,
          sec.resume,
          ...(sec.keywords || []),
          ...(sec.horsProgramme || []),
          ...(sec.parties || []).flatMap((p) => [
            p.titre,
            ...(p.contenus || []),
            ...(p.capacites || []),
          ]),
        ].join(" ")
      );
      return blob.includes(q);
    });
  }, [sections, periodFilter, query]);

  if (!open || !programme) return null;

  const handleCloseClick = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) dialog.close();
    else onCloseRef.current?.();
  };

  return (
    <dialog
      ref={dialogRef}
      className="ak-prog-dialog"
      closedby="any"
      aria-labelledby={titleId}
    >
      <div className="ak-prog-dlg-head">
        <div className="ak-prog-dlg-head-l">
          <span className="ak-prog-dlg-kicker">
            <Sparkles size={12} aria-hidden="true" />
            <span>Référentiel Officiel CPGE Maroc</span>
          </span>
          <h1 id={titleId} className="ak-prog-dlg-title">
            {programme.officialTitle || `Programme officiel — ${branchNom}`}
          </h1>
          <p className="ak-prog-dlg-sub">
            {sections.length} grands thèmes officiels · Contenus exigibles, capacités attendues et limites du programme
          </p>
        </div>

        <div className="ak-prog-dlg-head-r">
          {programme.pdfUrl && onOpenPdf && (
            <button
              type="button"
              className="ak-prog-action-btn is-pdf"
              onClick={() => {
                handleCloseClick();
                onOpenPdf({
                  url: programme.pdfUrl,
                  title: programme.officialTitle || `Programme officiel ${branchNom}`,
                  docType: "programme",
                  allowDownload: true,
                });
              }}
            >
              <FileText size={14} aria-hidden="true" />
              <span>Ouvrir le PDF officiel</span>
            </button>
          )}
          <button
            type="button"
            className="ak-prog-dlg-close"
            onClick={handleCloseClick}
            aria-label="Fermer le programme officiel"
            autoFocus
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="ak-prog-dlg-toolbar">
        <div className="ak-prog-dlg-periods" role="group" aria-label="Filtrer par période">
          <button
            type="button"
            className={`ak-prog-period-btn ${periodFilter === "all" ? "on" : ""}`}
            onClick={() => setPeriodFilter("all")}
          >
            Toute l'année ({sections.length})
          </button>
          {periods.map((per) => {
            const count = sections.filter((s) => s.period === per).length;
            return (
              <button
                key={per}
                type="button"
                className={`ak-prog-period-btn ${periodFilter === per ? "on" : ""}`}
                onClick={() => setPeriodFilter(per)}
              >
                {per} ({count})
              </button>
            );
          })}
        </div>

        <div className="ak-prog-dlg-tools-r">
          <div className="ak-prog-dlg-search">
            <Search size={14} className="ak-prog-dlg-search-ic" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un théorème, notion, hors-programme…"
              aria-label="Rechercher dans le programme officiel"
            />
            {query && (
              <button
                type="button"
                className="ak-prog-dlg-search-clear"
                onClick={() => setQuery("")}
                aria-label="Effacer la recherche"
              >
                <X size={12} />
              </button>
            )}
          </div>

          <button
            type="button"
            className="ak-prog-toggle-all"
            aria-expanded={expandAll}
            onClick={() => setExpandAll((v) => !v)}
          >
            {expandAll ? "Tout replier" : "Tout déplier"}
          </button>
        </div>
      </div>

      <div className="ak-prog-dlg-body">
        {filteredSections.length === 0 ? (
          <div className="ak-prog-empty">
            Aucun élément du programme officiel ne correspond à « {query} ».
          </div>
        ) : (
          <div className="ak-prog-dlg-list">
            {filteredSections.map((sec, idx) => (
              <details
                key={`${sec.id}-${expandAll ? "open" : "closed"}`}
                className="ak-prog-dlg-chapter"
                open={expandAll || Boolean(query.trim()) || idx === 0}
              >
                <summary className="ak-prog-dlg-chapter-sum">
                  <span className="ak-prog-dlg-ch-num" aria-hidden="true">
                    {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                  </span>
                  <span className="ak-prog-dlg-ch-main">
                    <span className="ak-prog-dlg-ch-title">
                      <MathText text={sec.titre} />
                    </span>
                    {sec.period && <span className="ak-prog-dlg-ch-per">{sec.period}</span>}
                  </span>
                  <span className="ak-prog-partie-meta">
                    {(sec.parties || []).length} axe{(sec.parties || []).length > 1 ? "s" : ""}
                  </span>
                  <ChevronDown size={16} className="ak-prog-chev" aria-hidden="true" />
                </summary>
                <div className="ak-prog-dlg-chapter-body">
                  <ProgrammeSectionBlock
                    section={sec}
                    defaultExpandParties={expandAll || Boolean(query.trim())}
                  />
                </div>
              </details>
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}
