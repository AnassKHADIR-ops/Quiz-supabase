import { useState, useEffect, useLayoutEffect, useRef, useMemo } from "react";
import { createPortal } from "react-dom";
import MathText from "./MathText.jsx";
import { examsApi } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { AlertTriangle, CheckCircle, Columns2, FileText, Printer, Rows3, ShieldCheck, X } from "lucide-react";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

function escapeCssString(value = "") {
  return String(value)
    .replace(/[\r\n]+/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .trim();
}

function isCompactChoiceList(choices = []) {
  if (!choices.length) return true;
  return choices.every((c) => {
    const raw = (c?.choice_text || "").trim();
    if (!raw || raw.includes("$$") || raw.includes("\\begin") || raw.includes("\\sqrt[")) return false;
    // Strip simple LaTeX command names to estimate visual character width
    const approx = raw
      .replace(/\\(dfrac|frac|left|right|mathbb|mathcal|displaystyle|leqslant|geqslant|infty|varnothing|cup|ln|sqrt|vec)/g, "X")
      .replace(/[{}\\$,;]/g, "");
    return approx.length <= 24;
  });
}

function getCorrectChoiceLetter(choices = []) {
  const idx = choices.findIndex((c) => c?.is_correct === true);
  return idx >= 0 ? LETTERS[idx] || String.fromCharCode(65 + idx) : null;
}

function splitSolutionParagraphs(text = "") {
  if (!text) return [];
  // Normalize blank lines around display math and split into clean compact paragraphs
  const cleaned = String(text)
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  const rawParas = cleaned.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  // Keep a short trailing "Réponse correcte : X." glued to the previous paragraph so it never orphans
  if (
    rawParas.length >= 2 &&
    /^R[eé]ponse\s+correcte\s*:/i.test(rawParas[rawParas.length - 1])
  ) {
    const last = rawParas.pop();
    rawParas[rawParas.length - 1] = `${rawParas[rawParas.length - 1]}\n${last}`;
  }
  return rawParas;
}

export default function PrintExamModal({ exam, initialMode = "statement", onClose }) {
  const { user, isStaff } = useAuth();
  const [mode, setMode] = useState(initialMode); // "statement" | "solution"
  const [columns, setColumns] = useState(2); // 2 (Journal) | 1 (Classique)
  const [density, setDensity] = useState("compact"); // "compact" | "comfort"
  const [showAnswerGrid, setShowAnswerGrid] = useState(true);
  const [previewWatermark, setPreviewWatermark] = useState(false);
  const [fullExam, setFullExam] = useState(exam);
  const [loading, setLoading] = useState(false);
  const docRef = useRef(null);

  // Close modal with Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  // Safeguard: If exam has no questions attached, fetch them automatically
  useEffect(() => {
    if (!exam) return;
    if (!exam.questions || exam.questions.length === 0) {
      if (exam.id) {
        setLoading(true);
        examsApi
          .get(exam.id)
          .then((data) => {
            if (data && data.questions) {
              setFullExam(data);
            }
          })
          .catch((err) => console.error("Failed to load exam questions for print", err))
          .finally(() => setLoading(false));
      }
    } else {
      setFullExam(exam);
    }
  }, [exam]);

  const currentExam = fullExam || exam;
  const questions = currentExam?.questions || [];
  const totalQuestions = questions.length;

  const hasSolutions = useMemo(
    () =>
      Boolean(
        questions.some(
          (q) => Boolean(q.solution_text) || Boolean(q.choices?.some((c) => c.is_correct === true))
        )
      ),
    [questions]
  );

  const maxChoiceCount = useMemo(
    () => Math.min(6, Math.max(4, ...questions.map((q) => q.choices?.length || 0))),
    [questions]
  );

  const printDateLabel = useMemo(
    () =>
      new Date().toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    []
  );

  // Option B (Filigrane social dynamique) :
  // - Énoncé seul : libre d'impression sans filigrane avec signature marketing d'acquisition.
  // - Corrigé officiel : imprimable par l'étudiant après soumission avec filigrane nominatif
  //   automatique sur chaque page A4. Le professeur garde un exemplaire propre (et peut prévisualiser le filigrane).
  const isSolutionUnlocked = mode === "solution" && hasSolutions;
  const isWatermarked = isSolutionUnlocked && (!isStaff || previewWatermark);
  const watermarkName = isStaff && previewWatermark ? "Prénom Nom" : user?.name || "Étudiant";
  const watermarkEmail =
    isStaff && previewWatermark ? "etudiant@exemple.com" : user?.email || "";
  const holderDisplay = watermarkEmail
    ? `${watermarkName} (${watermarkEmail})`
    : watermarkName;
  const watermarkSecondary = [watermarkEmail, "quiz.anasskhadir.com"].filter(Boolean).join(" · ");

  const pageFooterLeft =
    mode === "statement"
      ? "Corrigé détaillé et entraînement sur quiz.anasskhadir.com — Pr. Anass Khadir"
      : isWatermarked
      ? `Exemplaire personnel · ${watermarkName}${watermarkEmail ? ` · ${watermarkEmail}` : ""} · ${printDateLabel}`
      : "Corrigé officiel · quiz.anasskhadir.com — Pr. Anass Khadir";

  const dynamicPageStyle = `
    @media print {
      @page {
        @bottom-left {
          content: "${escapeCssString(pageFooterLeft)}";
          font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", sans-serif;
          font-size: 6.7pt;
          color: #64748b;
          vertical-align: top;
          padding-top: 2mm;
        }
      }
    }
  `;

  // Auto-scale any wide KaTeX display formulas so they never overflow a 2-column journal width
  useLayoutEffect(() => {
    const root = docRef.current;
    if (!root || loading) return;

    const fitAll = () => {
      const blocks = root.querySelectorAll(".math-block .katex-display, .katex-display");
      blocks.forEach((el) => {
        el.style.fontSize = "";
      });
      blocks.forEach((el) => {
        const available = el.parentElement?.clientWidth || el.clientWidth;
        const inner = el.querySelector(".katex") || el;
        const needed = inner.scrollWidth;
        if (available > 60 && needed > available + 2) {
          const ratio = Math.max(0.58, (available - 4) / needed);
          el.style.fontSize = `${(ratio * 100).toFixed(1)}%`;
        }
      });
    };

    fitAll();
    const raf = requestAnimationFrame(fitAll);
    window.addEventListener("resize", fitAll);
    window.addEventListener("beforeprint", fitAll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", fitAll);
      window.removeEventListener("beforeprint", fitAll);
    };
  }, [loading, mode, columns, density, totalQuestions]);

  if (!exam) return null;

  const handlePrint = () => {
    const origTitle = document.title;
    const suffix = mode === "statement" ? "Enonce" : "Corrige";
    document.title = `${currentExam.title || "Examen"} - ${suffix} - Pr Anass Khadir`;
    window.print();
    setTimeout(() => {
      document.title = origTitle;
    }, 1000);
  };

  const docClassName = [
    "print-document-container",
    "print-journal-sheet",
    `print-cols-${columns}`,
    `print-density-${density}`,
    mode === "solution" ? "print-mode-solution" : "print-mode-statement",
    isWatermarked ? "is-watermarked" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const modalContent = (
    <div className="print-portal-root">
      <style>{dynamicPageStyle}</style>
      {/* Print-only fixed watermark rooted directly on body portal so it repeats on EVERY A4 page */}
      {isWatermarked && (
        <div className="print-fixed-watermark" aria-hidden="true">
          {[0, 1, 2].map((bandIdx) => (
            <div key={bandIdx} className="print-wm-band">
              <span className="print-wm-primary">
                EXEMPLAIRE PERSONNEL · {String(watermarkName).toUpperCase()}
              </span>
              <span className="print-wm-secondary">{watermarkSecondary}</span>
            </div>
          ))}
        </div>
      )}
      <div className="modal-backdrop print-modal-backdrop" onMouseDown={onClose}>
        <div
          className="card print-modal-card"
          onMouseDown={(e) => e.stopPropagation()}
        >
          {/* ── Print Controls (Hidden when printing) ── */}
          <div className="print-controls print-toolbar">
            <div className="print-toolbar-group">
              <button
                type="button"
                className={`btn btn-sm ${mode === "statement" ? "btn-primary" : "btn-secondary"}`}
                onClick={() => setMode("statement")}
              >
                <FileText size={14} /> 1. Énoncé seul
              </button>
              <button
                type="button"
                className={`btn btn-sm ${mode === "solution" ? "btn-primary" : "btn-secondary"}`}
                onClick={() => setMode("solution")}
              >
                <CheckCircle size={14} /> 2. Sujet + Corrigé
              </button>
            </div>

            <div className="print-toolbar-group">
              <div className="print-segmented" role="group" aria-label="Nombre de colonnes">
                <button
                  type="button"
                  className={columns === 2 ? "active" : ""}
                  aria-pressed={columns === 2}
                  onClick={() => setColumns(2)}
                  title="Format journal académique sur 2 colonnes"
                >
                  <Columns2 size={14} /> 2 colonnes
                </button>
                <button
                  type="button"
                  className={columns === 1 ? "active" : ""}
                  aria-pressed={columns === 1}
                  onClick={() => setColumns(1)}
                  title="Format classique sur 1 colonne"
                >
                  <Rows3 size={14} /> 1 colonne
                </button>
              </div>

              <div className="print-segmented" role="group" aria-label="Densité du texte">
                <button
                  type="button"
                  className={density === "compact" ? "active" : ""}
                  aria-pressed={density === "compact"}
                  onClick={() => setDensity("compact")}
                >
                  Compact
                </button>
                <button
                  type="button"
                  className={density === "comfort" ? "active" : ""}
                  aria-pressed={density === "comfort"}
                  onClick={() => setDensity("comfort")}
                >
                  Confort
                </button>
              </div>

              {mode === "statement" && (
                <label className="print-grid-toggle">
                  <input
                    type="checkbox"
                    checked={showAnswerGrid}
                    onChange={(e) => setShowAnswerGrid(e.target.checked)}
                  />
                  <span>Grille QCM</span>
                </label>
              )}

              {isSolutionUnlocked && isStaff && (
                <label className="print-grid-toggle">
                  <input
                    type="checkbox"
                    checked={previewWatermark}
                    onChange={(e) => setPreviewWatermark(e.target.checked)}
                  />
                  <span>Aperçu filigrane élève</span>
                </label>
              )}
            </div>

            <div className="print-toolbar-group">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handlePrint}
                disabled={loading || (mode === "solution" && !hasSolutions)}
                style={{ fontWeight: 800 }}
              >
                <Printer size={15} /> Imprimer / PDF A4
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={onClose}
                aria-label="Fermer l'aperçu d'impression"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="print-controls print-tip-bar">
            {isWatermarked ? (
              <span className="print-tip-wm">
                <ShieldCheck size={13} aria-hidden="true" />
                <span>
                  Exemplaire personnel attribué à <strong>{holderDisplay}</strong> — filigrane discret appliqué sur chaque page A4. Activez <em>« Graphiques d'arrière-plan »</em> et décochez <em>« En-têtes et pieds de page »</em>.
                </span>
              </span>
            ) : (
              <span>
                Format A4 ({columns === 2 ? "2 colonnes" : "1 colonne"}, {density === "compact" ? "compact" : "confort"}). Dans la fenêtre d'impression, activez <em>« Graphiques d'arrière-plan »</em> et décochez <em>« En-têtes et pieds de page »</em>.
              </span>
            )}
          </div>

          {loading && (
            <div style={{ textAlign: "center", padding: "48px 0" }}>
              <span className="spinner" style={{ width: 28, height: 28, borderWidth: 3 }} />
              <p style={{ color: "var(--text-muted)", marginTop: 12, fontSize: "0.9rem" }}>
                Préparation du document A4 et des formules LaTeX…
              </p>
            </div>
          )}

          {/* ── Printable A4 Journal Document ── */}
          {!loading && (
            <div className="print-preview-stage">
              <article ref={docRef} className={docClassName}>
                {/* On-screen preview watermark bands (hidden in @media print, where .print-fixed-watermark takes over) */}
                {isWatermarked && (
                  <div className="print-preview-watermark" aria-hidden="true">
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((bandIdx) => (
                      <div key={bandIdx} className="print-wm-band">
                        <span className="print-wm-primary">
                          EXEMPLAIRE PERSONNEL · {String(watermarkName).toUpperCase()}
                        </span>
                        <span className="print-wm-secondary">{watermarkSecondary}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Minimalist Journal Masthead */}
                <header className="print-header print-journal-header">
                  <div className="print-journal-topbar">
                    <span>PR. ANASS KHADIR • MATHÉMATIQUES</span>
                    <span>
                      {[
                        currentExam.year ? `SESSION ${currentExam.year}` : null,
                        currentExam.duration_minutes ? `DURÉE : ${currentExam.duration_minutes} MIN` : null,
                        `${totalQuestions} QUESTIONS`,
                        mode === "statement" ? "ÉNONCÉ" : "CORRIGÉ OFFICIEL",
                      ]
                        .filter(Boolean)
                        .join("  •  ")}
                    </span>
                  </div>

                  <h1 className="print-journal-title">{currentExam.title}</h1>

                  {currentExam.description && (
                    <p className="print-journal-desc">{currentExam.description}</p>
                  )}
                </header>

                {/* Personalized Ownership Strip (Solution Mode — Option B) */}
                {isWatermarked && (
                  <div className="print-personal-strip">
                    <span>
                      <strong>Exemplaire personnel :</strong> {holderDisplay}
                    </span>
                    <span>
                      Édité le {printDateLabel} · Usage personnel — partage non autorisé
                    </span>
                  </div>
                )}

                {/* Compact 1-Line Student Info Strip (Statement mode only) */}
                {mode === "statement" && (
                  <div className="print-student-box print-student-strip">
                    <span>
                      <strong>Nom &amp; Prénom :</strong> __________________________________
                    </span>
                    <span>
                      <strong>Groupe :</strong> ______________
                    </span>
                    <span>
                      <strong>Date :</strong> ____________
                    </span>
                    <span>
                      <strong>Note :</strong> ____ / {totalQuestions}
                    </span>
                  </div>
                )}

                {/* Quick Answer Key Strip (Solution mode only) */}
                {mode === "solution" && hasSolutions && totalQuestions > 0 && (
                  <section className="print-answer-key" aria-label="Clé rapide des réponses">
                    <div className="print-answer-key-title">
                      <CheckCircle size={12} />
                      <span>Clé rapide des réponses officielles</span>
                    </div>
                    <div className="print-answer-key-grid">
                      {questions.map((q, idx) => {
                        const letter = getCorrectChoiceLetter(q.choices);
                        return (
                          <span key={q.id || idx} className="print-answer-key-chip">
                            <b>Q{idx + 1}</b>
                            <em>{letter || "—"}</em>
                          </span>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Notice if student opens solution tab before submitting */}
                {mode === "solution" && !hasSolutions && (
                  <div className="print-solution-locked">
                    <AlertTriangle size={16} />
                    <span>
                      Le corrigé détaillé et les bonnes réponses sont protégés avant la soumission du QCM.
                      Soumettez votre copie (en Mode Concours ou Mode Entraînement) pour débloquer et imprimer
                      instantanément le corrigé complet.
                    </span>
                  </div>
                )}

                {/* Main Newspaper / Journal Columns */}
                {totalQuestions === 0 ? (
                  <div style={{ textAlign: "center", padding: "30px 0", color: "#64748b" }}>
                    <p>Aucune question enregistrée pour cet examen.</p>
                  </div>
                ) : (
                  <div className="print-journal-columns">
                    {questions.map((q, qIdx) => {
                      const compactChoices = isCompactChoiceList(q.choices);
                      const correctLetter = mode === "solution" ? getCorrectChoiceLetter(q.choices) : null;

                      return (
                        <section
                          key={q.id || qIdx}
                          className={`print-question-block print-q-item ${
                            mode === "solution" ? "is-solution" : "is-statement"
                          }`}
                        >
                          <div className="print-q-stem-wrap">
                            <div className="print-q-head">
                              <span className="print-q-num">Q{qIdx + 1}</span>
                              {q.topic && <span className="print-q-topic">{q.topic}</span>}
                              {correctLetter && (
                                <span className="print-q-ans-pill">✓ {correctLetter}</span>
                              )}
                            </div>

                            <div className="print-q-text">
                              <MathText text={q.question_text} />
                            </div>

                            <div
                              className={`print-q-choices ${
                                compactChoices ? "is-inline" : "is-stacked"
                              }`}
                            >
                              {q.choices?.map((c, cIdx) => {
                                const letter = LETTERS[cIdx] || String.fromCharCode(65 + cIdx);
                                const isCorrect = mode === "solution" && c.is_correct === true;

                                return (
                                  <div
                                    key={c.id || cIdx}
                                    className={`print-choice-item print-q-choice ${
                                      isCorrect ? "is-correct" : ""
                                    }`}
                                  >
                                    <span className="print-q-choice-mark">
                                      {mode === "statement" ? "☐" : isCorrect ? "✓" : "·"} {letter})
                                    </span>
                                    <span className="print-q-choice-text">
                                      <MathText text={c.choice_text} />
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {mode === "solution" && q.solution_text && (
                            <div className="print-q-solution">
                              {splitSolutionParagraphs(q.solution_text).map((para, pIdx) => (
                                <div key={pIdx} className="print-q-sol-para">
                                  {pIdx === 0 && (
                                    <span className="print-q-solution-label">Corrigé : </span>
                                  )}
                                  <MathText text={para} />
                                </div>
                              ))}
                            </div>
                          )}
                        </section>
                      );
                    })}

                    {/* Compact Printable QCM Answer Sheet tucked cleanly inside column flow */}
                    {mode === "statement" && showAnswerGrid && totalQuestions > 0 && (
                      <section className="print-answer-sheet">
                        <div className="print-answer-sheet-head">
                          <span>GRILLE DE RÉPONSES</span>
                          <span>1 seule case / question</span>
                        </div>
                        <div className="print-answer-sheet-grid">
                          {questions.map((q, idx) => (
                            <div key={q.id || idx} className="print-sheet-row">
                              <span className="print-sheet-q">Q{idx + 1}</span>
                              <span className="print-sheet-bubbles">
                                {Array.from(
                                  { length: Math.min(q.choices?.length || maxChoiceCount, 6) },
                                  (_, ci) => (
                                    <span key={ci} className="print-sheet-bubble">
                                      {LETTERS[ci]}
                                    </span>
                                  )
                                )}
                              </span>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}
                  </div>
                )}

                {/* On-screen preview footer (Print uses native @page running footer + page X / Y) */}
                <footer className="print-footer print-journal-footer">
                  <span>{pageFooterLeft}</span>
                  <span>
                    {currentExam.title} • {mode === "statement" ? "Énoncé A4" : "Corrigé A4"}
                  </span>
                </footer>
              </article>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
