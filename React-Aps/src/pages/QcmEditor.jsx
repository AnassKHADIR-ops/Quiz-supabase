import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { examsApi } from "../api.js";
import MathText from "../components/MathText.jsx";
import { ISCAE_2025_EXAM } from "../data/iscae2025Data.js";

const BLANK_JSON_TEMPLATE = {
  title: "Concours [Nom de l'école] [Année]",
  description: "Épreuve officielle de Mathématiques — Durée : 2 heures.",
  year: 2026,
  duration_minutes: 120,
  is_published: true,
  questions: [
    {
      topic: "Limites",
      question_type: "single",
      question_text: "Calculer la limite suivante :\n$$\\lim_{x \\to 0} \\frac{\\sin x}{x}$$",
      choices: [
        { choice_text: "$0$", is_correct: false },
        { choice_text: "$1$", is_correct: true },
        { choice_text: "$+\\infty$", is_correct: false },
        { choice_text: "$-1$", is_correct: false },
        { choice_text: "Autre réponse", is_correct: false },
      ],
      solution_text: "D'après la limite usuelle en $0$ :\n$$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$$\nRéponse correcte : B.",
    },
  ],
};

const AI_CONVERSION_PROMPT = `Convertis ce sujet de concours (et son corrigé) en un objet JSON strictement compatible avec ma plateforme QCM React + KaTeX.
Règles obligatoires :
1. Retourne UNIQUEMENT du JSON valide (sans texte avant ni après).
2. Utilise $...$ pour les maths en ligne et $$...$$ pour les formules centrées. N'utilise PAS \\[...\\], \\(...\\), \\textbf{}, \\textit{}, \\begin{itemize} ou \\item en dehors des maths.
3. Dans le JSON, chaque backslash LaTeX doit être doublé (ex: "\\\\dfrac{1}{2}", "\\\\mathbb{R}").
4. Chaque question doit avoir exactement une réponse avec "is_correct": true.
5. Vérifie mathématiquement chaque calcul et chaque bonne réponse avant de répondre.

Format JSON attendu :
${JSON.stringify(BLANK_JSON_TEMPLATE, null, 2)}`;

const blankQuestion = () => ({
  question_text: "",
  topic: "",
  solution_text: "",
  resource_url: "",
  choices: Array.from({ length: 5 }, (_, i) => ({
    choice_text: i === 4 ? "Autre réponse" : "",
    is_correct: i === 0,
  })),
});

function Preview({ value }) {
  return (
    <div className="qcm-math-preview">
      {value ? <MathText text={value} /> : <span>Le rendu apparaîtra ici.</span>}
    </div>
  );
}

function validateImportPayload(rawText) {
  if (!rawText || !rawText.trim()) {
    return { valid: false, error: "Collez un JSON ou chargez un modèle / fichier .json." };
  }
  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch (err) {
    return { valid: false, error: `JSON invalide : ${err.message}` };
  }

  const questions = Array.isArray(parsed) ? parsed : parsed?.questions;
  if (!Array.isArray(questions) || questions.length === 0) {
    return {
      valid: false,
      error: "Le JSON doit contenir un tableau de questions (ou un objet avec la clé « questions »).",
    };
  }

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    if (!q || typeof q.question_text !== "string" || !q.question_text.trim()) {
      return { valid: false, error: `Question ${i + 1} : le champ « question_text » est obligatoire.` };
    }
    if (!Array.isArray(q.choices) || q.choices.length < 2) {
      return { valid: false, error: `Question ${i + 1} : au moins 2 choix sont requis dans « choices ».` };
    }
    const correctCount = q.choices.filter((c) => Boolean(c?.is_correct)).length;
    if (correctCount === 0) {
      return { valid: false, error: `Question ${i + 1} : aucun choix n'a « is_correct: true ».` };
    }
    for (let j = 0; j < q.choices.length; j++) {
      if (!q.choices[j] || typeof q.choices[j].choice_text !== "string" || !q.choices[j].choice_text.trim()) {
        return { valid: false, error: `Question ${i + 1}, choix ${j + 1} : « choice_text » manquant.` };
      }
    }
  }

  const meta = !Array.isArray(parsed) && parsed && typeof parsed === "object" ? parsed : null;
  return { valid: true, questions, meta };
}

export default function QcmEditor() {
  const { examId } = useParams();
  const navigate = useNavigate();

  const [exam, setExam] = useState(null);
  const [draft, setDraft] = useState(blankQuestion);
  const [selectedId, setSelectedId] = useState(null);
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [dragIndex, setDragIndex] = useState(null);

  // Native <dialog> bulk importer state
  const importDialogRef = useRef(null);
  const [importJson, setImportJson] = useState("");
  const [importMode, setImportMode] = useState("sync"); // "sync" | "append"
  const [syncExamMeta, setSyncExamMeta] = useState(true);
  const [importing, setImporting] = useState(false);
  const [importProgress, setImportProgress] = useState("");
  const [importError, setImportError] = useState("");
  const [copyFeedback, setCopyFeedback] = useState("");

  const load = async () => {
    const data = await examsApi.get(examId);
    setExam(data);
    setLoading(false);
    return data;
  };

  useEffect(() => {
    load().catch((e) => {
      setNotice(e.message);
      setLoading(false);
    });
  }, [examId]);

  // Safari fallback for closedby="any" light dismiss on native <dialog>
  useEffect(() => {
    const dialog = importDialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e) && !importing) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [importing]);

  const openImportDialog = () => {
    setImportError("");
    setImportProgress("");
    if (importDialogRef.current && !importDialogRef.current.open) {
      importDialogRef.current.showModal();
    }
  };

  const closeImportDialog = () => {
    if (importing) return;
    if (importDialogRef.current?.open) {
      importDialogRef.current.close();
    }
  };

  const loadIscae2025Preset = () => {
    setImportError("");
    setImportProgress("");
    setImportMode("sync");
    setSyncExamMeta(true);
    setImportJson(
      JSON.stringify(
        {
          title: ISCAE_2025_EXAM.title,
          description: ISCAE_2025_EXAM.description,
          year: ISCAE_2025_EXAM.year,
          duration_minutes: ISCAE_2025_EXAM.duration_minutes,
          is_published: ISCAE_2025_EXAM.is_published,
          questions: ISCAE_2025_EXAM.questions,
        },
        null,
        2
      )
    );
  };

  const downloadJsonFile = (obj, filename) => {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportCurrentExamJson = () => {
    if (!exam) return;
    const payload = {
      title: exam.title,
      description: exam.description || "",
      duration_minutes: exam.duration_minutes || 120,
      is_published: Boolean(exam.is_published),
      questions: (exam.questions || []).map((q, idx) => ({
        position: idx,
        topic: q.topic || "",
        question_type: q.question_type || "single",
        question_text: q.question_text || "",
        solution_text: q.solution_text || "",
        resource_url: q.resource_url || "",
        choices: (q.choices || []).map((c) => ({
          choice_text: c.choice_text,
          is_correct: Boolean(c.is_correct),
        })),
      })),
    };
    const slug = (exam.title || "qcm").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    downloadJsonFile(payload, `${slug || "qcm"}.json`);
  };

  const copyAiPrompt = async () => {
    try {
      await navigator.clipboard.writeText(AI_CONVERSION_PROMPT);
      setCopyFeedback("Prompt IA copié !");
      setTimeout(() => setCopyFeedback(""), 2500);
    } catch {
      setImportError("Copie automatique bloquée par le navigateur : téléchargez le modèle .json à la place.");
    }
  };

  const handleJsonFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImportError("");
      setImportJson(typeof reader.result === "string" ? reader.result : "");
    };
    reader.onerror = () => setImportError("Impossible de lire le fichier sélectionné.");
    reader.readAsText(file, "utf-8");
    e.target.value = "";
  };

  const runBulkImport = async () => {
    setImportError("");
    const check = validateImportPayload(importJson);
    if (!check.valid) {
      setImportError(check.error);
      return;
    }

    setImporting(true);
    try {
      const { questions: incoming, meta } = check;

      if (syncExamMeta && meta && (meta.title || meta.description || meta.duration_minutes || meta.year)) {
        setImportProgress("Mise à jour des informations générales du QCM…");
        const metaPayload = {};
        if (meta.title) metaPayload.title = meta.title;
        if (meta.description !== undefined) metaPayload.description = meta.description;
        if (meta.year) metaPayload.year = Number(meta.year);
        if (meta.duration_minutes) metaPayload.duration_minutes = Number(meta.duration_minutes);
        if (typeof meta.is_published === "boolean") metaPayload.is_published = meta.is_published;
        await examsApi.update(examId, metaPayload);
      }

      const freshExam = await load();
      const existingQuestions = Array.isArray(freshExam?.questions) ? freshExam.questions : [];
      const basePos = importMode === "append" ? existingQuestions.length : 0;

      for (let i = 0; i < incoming.length; i++) {
        const q = incoming[i];
        const targetPos = basePos + i;
        setImportProgress(`Importation de la question ${i + 1} / ${incoming.length}…`);

        const payload = {
          question_text: q.question_text.trim(),
          question_type: q.question_type || "single",
          topic: q.topic || "",
          solution_text: q.solution_text || "",
          resource_url: q.resource_url || "",
          position: targetPos,
          choices: q.choices.map((c) => ({
            choice_text: c.choice_text.trim(),
            is_correct: Boolean(c.is_correct),
          })),
        };

        const existingAtSlot = importMode === "sync" ? existingQuestions[i] : null;
        if (existingAtSlot?.id) {
          await examsApi.updateQuestion(existingAtSlot.id, payload);
        } else {
          await examsApi.addQuestion(examId, payload);
        }
      }

      const updatedExam = await load();
      if (updatedExam?.questions?.length > 0) {
        select(updatedExam.questions[0]);
      }

      setNotice(
        `Import terminé : ${incoming.length} question(s) synchronisée(s) avec succès (total : ${updatedExam?.questions?.length || incoming.length}).`
      );
      setImportProgress("");
      if (importDialogRef.current?.open) {
        importDialogRef.current.close();
      }
    } catch (err) {
      setImportError(err.message || "Erreur lors de l'importation en masse.");
    } finally {
      setImporting(false);
    }
  };

  const reorderLocal = (from, to) =>
    setExam((prev) => {
      const questions = [...prev.questions];
      const [moved] = questions.splice(from, 1);
      questions.splice(to, 0, moved);
      return { ...prev, questions };
    });

  const persistOrder = async () => {
    try {
      await examsApi.reorderQuestions(
        examId,
        exam.questions.map((q) => q.id)
      );
    } catch (err) {
      setNotice(err.message);
      await load();
    }
  };

  const select = (question) => {
    setSelectedId(question.id);
    setDraft({
      question_text: question.question_text || "",
      topic: question.topic || "",
      solution_text: question.solution_text || "",
      resource_url: question.resource_url || "",
      choices: question.choices.map((c) => ({
        choice_text: c.choice_text,
        is_correct: Boolean(c.is_correct),
      })),
    });
  };

  const newQuestion = () => {
    setSelectedId(null);
    setDraft(blankQuestion());
  };

  const save = async (e) => {
    e.preventDefault();
    try {
      if (selectedId) {
        await examsApi.updateQuestion(selectedId, draft);
      } else {
        await examsApi.addQuestion(examId, {
          ...draft,
          position: exam?.questions?.length || 0,
        });
      }
      const data = await load();
      const saved = selectedId
        ? data.questions.find((q) => q.id === selectedId)
        : data.questions.at(-1);
      if (saved) select(saved);
      setNotice(selectedId ? "Question modifiée." : "Question ajoutée.");
    } catch (err) {
      setNotice(err.message);
    }
  };

  const remove = async () => {
    if (!selectedId || !window.confirm("Supprimer cette question ?")) return;
    try {
      await examsApi.deleteQuestion(selectedId);
      await load();
      newQuestion();
      setNotice("Question supprimée.");
    } catch (err) {
      setNotice(err.message);
    }
  };

  const setChoice = (index, next) => {
    const choices = [...draft.choices];
    choices[index] = { ...choices[index], ...next };
    setDraft({ ...draft, choices });
  };

  const parsedCheck = importJson.trim() ? validateImportPayload(importJson) : null;

  if (loading) {
    return (
      <div className="center-msg">
        <span className="spinner" />
      </div>
    );
  }

  if (!exam) {
    return (
      <div className="page">
        <p className="error-msg">{notice || "QCM introuvable."}</p>
      </div>
    );
  }

  return (
    <main className="page qcm-editor-page">
      <header className="qcm-editor-head">
        <div>
          <Link to="/management">← Gestion des QCM</Link>
          <div className="section-label">ÉDITEUR QCM</div>
          <h1>{exam.title}</h1>
          <p>
            {exam.questions.length} question(s) · {exam.is_published ? "Publié" : "Brouillon"}
          </p>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={openImportDialog}
          >
            Importer / Exporter JSON
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate(`/exam/${exam.id}`)}
          >
            Prévisualiser comme étudiant
          </button>
        </div>
      </header>

      {notice && <div className="management-notice" role="status">{notice}</div>}

      <div className="qcm-editor-layout">
        <aside className="qcm-question-nav">
          <button type="button" className="btn btn-primary" onClick={newQuestion}>
            + Nouvelle question
          </button>
          <div className="qcm-question-list">
            {exam.questions.map((q, i) => (
              <button
                type="button"
                key={q.id}
                draggable
                className={`${selectedId === q.id ? "active" : ""} ${
                  dragIndex === i ? "dragging" : ""
                }`}
                onClick={() => select(q)}
                onDragStart={() => setDragIndex(i)}
                onDragEnter={() => {
                  if (dragIndex === null || dragIndex === i) return;
                  reorderLocal(dragIndex, i);
                  setDragIndex(i);
                }}
                onDragOver={(e) => e.preventDefault()}
                onDragEnd={() => {
                  setDragIndex(null);
                  persistOrder();
                }}
                title="Cliquez-glissez pour réordonner"
              >
                <span>{i + 1}</span>
                <div>
                  <strong>Question {i + 1}</strong>
                  <small>
                    {q.question_text.replace(/\$.*?\$/g, "math").slice(0, 48)}…
                  </small>
                </div>
              </button>
            ))}
            {exam.questions.length === 0 && <p>Aucune question.</p>}
          </div>
        </aside>

        <form className="qcm-question-form" onSubmit={save}>
          <div className="qcm-form-title">
            <div>
              <span>{selectedId ? "MODIFIER" : "NOUVELLE QUESTION"}</span>
              <h2>{selectedId ? "Question sélectionnée" : "Créer une question"}</h2>
            </div>
            {selectedId && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={remove}
              >
                Supprimer
              </button>
            )}
          </div>

          <label>
            Thème / Chapitre (optionnel)
            <input
              type="text"
              value={draft.topic}
              onChange={(e) => setDraft({ ...draft, topic: e.target.value })}
              placeholder="Ex. Limites, Suites numériques, Calcul intégral…"
            />
          </label>

          <label>
            Énoncé de la question
            <textarea
              required
              value={draft.question_text}
              onChange={(e) => setDraft({ ...draft, question_text: e.target.value })}
              placeholder={
                "Texte normal ou LaTeX, par exemple : Soit $S$ dans $\\mathbb{R}$…"
              }
            />
          </label>
          <Preview value={draft.question_text} />
          <small className="qcm-latex-note">
            LaTeX est détecté automatiquement entre <code>$...$</code> ou <code>$$...$$</code>.
          </small>

          <div className="qcm-answers-head">
            <div>
              <h3>Réponses</h3>
              <p>Choisissez la bonne réponse.</p>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() =>
                setDraft({
                  ...draft,
                  choices: [...draft.choices, { choice_text: "", is_correct: false }],
                })
              }
            >
              + Réponse
            </button>
          </div>

          <div className="qcm-answer-list">
            {draft.choices.map((choice, i) => (
              <article className={choice.is_correct ? "correct" : ""} key={i}>
                <input
                  type="radio"
                  name="correct"
                  aria-label={`Marquer le choix ${String.fromCharCode(65 + i)} comme bonne réponse`}
                  checked={choice.is_correct}
                  onChange={() =>
                    setDraft({
                      ...draft,
                      choices: draft.choices.map((c, index) => ({
                        ...c,
                        is_correct: index === i,
                      })),
                    })
                  }
                />
                <b>{String.fromCharCode(65 + i)}</b>
                <div>
                  <label>
                    {choice.is_correct
                      ? "Bonne réponse"
                      : `Réponse ${String.fromCharCode(65 + i)}`}
                    <textarea
                      required
                      value={choice.choice_text}
                      onChange={(e) =>
                        setChoice(i, { choice_text: e.target.value })
                      }
                      placeholder="Texte ou LaTeX"
                    />
                  </label>
                  <Preview value={choice.choice_text} />
                </div>
                {draft.choices.length > 2 && (
                  <button
                    type="button"
                    aria-label={`Supprimer la réponse ${String.fromCharCode(65 + i)}`}
                    onClick={() => {
                      const choices = draft.choices.filter((_, index) => index !== i);
                      if (!choices.some((c) => c.is_correct)) choices[0].is_correct = true;
                      setDraft({ ...draft, choices });
                    }}
                  >
                    ×
                  </button>
                )}
              </article>
            ))}
          </div>

          <label>
            Correction expliquée (visible après la soumission)
            <textarea
              value={draft.solution_text}
              onChange={(e) => setDraft({ ...draft, solution_text: e.target.value })}
              placeholder="Texte ou LaTeX"
            />
          </label>
          <Preview value={draft.solution_text} />

          <label>
            Vidéo explicative YouTube (optionnel)
            <input
              type="url"
              value={draft.resource_url}
              onChange={(e) => setDraft({ ...draft, resource_url: e.target.value })}
              placeholder="https://www.youtube.com/watch?v=…"
            />
          </label>
          <small className="qcm-latex-note">
            Si renseigné, un bouton "Voir l'explication" ouvrira la vidéo dans l'app une fois
            l'examen soumis par l'étudiant. Laissez vide pour ne pas afficher de bouton.
          </small>

          <div className="qcm-save-row">
            <button type="submit" className="btn btn-primary">
              {selectedId ? "Enregistrer les modifications" : "Ajouter la question au QCM"}
            </button>
          </div>
        </form>
      </div>

      {/* Native <dialog> Bulk Importer (Modern Web Guidance) */}
      <dialog
        ref={importDialogRef}
        className="qcm-import-dialog"
        aria-labelledby="qcm-import-title"
        closedby="any"
      >
        <div className="qcm-import-head">
          <div>
            <h1 id="qcm-import-title">Importer des questions en masse</h1>
            <p>
              Importez un concours complet en un seul clic sans saisir les questions une par une.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={closeImportDialog}
            disabled={importing}
            aria-label="Fermer la fenêtre d'importation"
          >
            ×
          </button>
        </div>

        <div className="qcm-import-presets">
          <label className="btn btn-primary btn-sm" style={{ cursor: "pointer" }}>
            Charger un fichier .json
            <input
              type="file"
              accept=".json,application/json"
              className="visually-hidden"
              onChange={handleJsonFileUpload}
              disabled={importing}
            />
          </label>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => downloadJsonFile(BLANK_JSON_TEMPLATE, "modele-concours-qcm.json")}
            disabled={importing}
          >
            Télécharger modèle .json
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={exportCurrentExamJson}
            disabled={importing}
          >
            Exporter ce QCM (.json)
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={copyAiPrompt}
            disabled={importing}
          >
            {copyFeedback || "Copier le prompt IA"}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={loadIscae2025Preset}
            disabled={importing}
          >
            Modèle ISCAE 2025 (20 Q)
          </button>
        </div>

        <div className="qcm-import-options">
          <label>
            Mode d'importation
            <select
              value={importMode}
              onChange={(e) => setImportMode(e.target.value)}
              disabled={importing}
            >
              <option value="sync">
                Synchroniser / Mettre à jour les questions existantes (recommandé, sans doublon)
              </option>
              <option value="append">Ajouter à la suite des questions existantes</option>
            </select>
          </label>
          <label className="management-check">
            <input
              type="checkbox"
              checked={syncExamMeta}
              onChange={(e) => setSyncExamMeta(e.target.checked)}
              disabled={importing}
            />
            <span>Mettre aussi à jour le titre, la description et la durée (si présents dans le JSON)</span>
          </label>
        </div>

        <label className="qcm-import-textarea-label">
          Contenu JSON des questions
          <textarea
            value={importJson}
            onChange={(e) => {
              setImportJson(e.target.value);
              setImportError("");
            }}
            rows={10}
            disabled={importing}
            placeholder='{"title":"...","duration_minutes":120,"questions":[{"question_text":"...","topic":"...","solution_text":"...","choices":[{"choice_text":"...","is_correct":true}]}]}'
          />
        </label>

        {parsedCheck && (
          <div
            className={parsedCheck.valid ? "management-notice" : "error-msg"}
            role="status"
            style={{ margin: "10px 0 0" }}
          >
            {parsedCheck.valid
              ? `✓ JSON valide : ${parsedCheck.questions.length} question(s) prête(s) à être importée(s).`
              : parsedCheck.error}
          </div>
        )}

        {importError && (
          <p className="error-msg" role="alert" style={{ marginTop: 10 }}>
            {importError}
          </p>
        )}

        {importProgress && (
          <p style={{ marginTop: 10, fontWeight: 700, color: "var(--primary)", fontSize: "0.9rem" }} role="status">
            {importProgress}
          </p>
        )}

        <div className="qcm-import-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={closeImportDialog}
            disabled={importing}
          >
            Annuler
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={runBulkImport}
            disabled={importing || !parsedCheck?.valid}
          >
            {importing ? "Importation en cours…" : "Lancer l'importation"}
          </button>
        </div>
      </dialog>
    </main>
  );
}
