import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Check,
  CheckCircle2,
  Lock,
  PenLine,
  Plus,
  Target,
  Trash,
  X,
} from "./Icon.jsx";
import MathText from "./MathText.jsx";
import {
  MASTERY_LEVELS,
  TASK_KINDS,
  TASK_PRIORITIES,
  buildCheckableProgrammeItems,
  createEmptyChapterProgress,
  getMasteryMeta,
  getPriorityMeta,
} from "../services/studentProgressService.js";

/**
 * Aiguille de maîtrise interactive (jauge semi-circulaire SVG animée).
 * L'étudiant clique directement sur un niveau (ou sur un arc) pour situer sa maîtrise du chapitre.
 */
export function MasteryGauge({ level = 0, onChange, disabled = false }) {
  const safeLevel = Number.isInteger(Number(level)) ? Number(level) : 0;
  const meta = getMasteryMeta(safeLevel);
  const labelId = useId();

  // Arcs semi-circulaires (centre 110, 106, rayon 82)
  // 4 segments égaux de 45° : [-90..-45], [-45..0], [0..45], [45..90]
  const segments = [
    { lvl: 1, d: "M 28 106 A 82 82 0 0 1 52.02 48.02", cls: "seg-weak", title: "Faible — À reprendre" },
    { lvl: 2, d: "M 54.85 45.19 A 82 82 0 0 1 108 24.02", cls: "seg-medium", title: "Moyen — En progrès" },
    { lvl: 3, d: "M 112 24.02 A 82 82 0 0 1 165.15 45.19", cls: "seg-good", title: "Bien acquis" },
    { lvl: 4, d: "M 167.98 48.02 A 82 82 0 0 1 192 106", cls: "seg-strong", title: "Fort — Maîtrisé" },
  ];

  return (
    <div className="ak-gauge-wrap" aria-labelledby={labelId}>
      <div className="ak-gauge-svg-box">
        <svg
          viewBox="0 0 220 124"
          className="ak-gauge-svg"
          role="img"
          aria-label={`Niveau de maîtrise : ${meta.label}`}
        >
          {/* Piste de fond douce */}
          <path
            d="M 28 106 A 82 82 0 0 1 192 106"
            fill="none"
            className="ak-gauge-track"
            strokeWidth="14"
            strokeLinecap="round"
          />

          {/* 4 arcs colorés apaisants, cliquables */}
          {segments.map((seg) => {
            const isActive = safeLevel >= seg.lvl;
            const isSelected = safeLevel === seg.lvl;
            return (
              <path
                key={seg.lvl}
                d={seg.d}
                fill="none"
                strokeWidth={isSelected ? "16" : "14"}
                strokeLinecap="round"
                className={`ak-gauge-seg ${seg.cls} ${isActive ? "is-lit" : ""} ${disabled ? "is-disabled" : ""}`}
                onClick={() => !disabled && onChange?.(seg.lvl)}
              >
                <title>{seg.title}</title>
              </path>
            );
          })}

          {/* Repères fins autour du cadran */}
          {[-72, -36, 0, 36, 72].map((deg) => (
            <line
              key={deg}
              x1="110"
              y1="34"
              x2="110"
              y2="40"
              className="ak-gauge-tick"
              transform={`rotate(${deg} 110 106)`}
            />
          ))}

          {/* Aiguille rotative fluide */}
          <g
            className="ak-gauge-needle-group"
            style={{ transform: `rotate(${meta.angle}deg)` }}
          >
            <path
              d="M 107.2 106 L 109.2 35 L 110.8 35 L 112.8 106 Z"
              className={`ak-gauge-needle tone-${meta.tone}`}
            />
          </g>

          {/* Pivot central */}
          <circle cx="110" cy="106" r="9.5" className="ak-gauge-hub-outer" />
          <circle cx="110" cy="106" r="4.5" className={`ak-gauge-hub-inner tone-${meta.tone}`} />
        </svg>

        <div className={`ak-gauge-status tone-${meta.tone}`} id={labelId}>
          {meta.label}
        </div>
        <p className="ak-gauge-hint">{meta.hint}</p>
      </div>

      {/* Boutons rapides de sélection du niveau */}
      <div className="ak-gauge-pills" role="group" aria-label="Choisir son niveau de maîtrise">
        {MASTERY_LEVELS.map((m) => {
          const on = safeLevel === m.level;
          return (
            <button
              key={m.level}
              type="button"
              disabled={disabled}
              aria-pressed={on}
              className={`ak-gauge-pill tone-${m.tone} ${on ? "on" : ""}`}
              onClick={() => onChange?.(m.level)}
            >
              <span className={`ak-gauge-pill-dot tone-${m.tone}`} aria-hidden="true" />
              <span>{m.short}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Pastille compacte de maîtrise affichée directement sur l'en-tête d'une carte chapitre.
 */
export function ChapterMasteryChip({ progress, totalCheckable = 0 }) {
  const safe = progress || createEmptyChapterProgress();
  const level = Number(safe.mastery_level || 0);
  const checkedCount = Array.isArray(safe.checked_items) ? safe.checked_items.length : 0;
  const tasks = Array.isArray(safe.custom_tasks) ? safe.custom_tasks : [];

  if (level === 0 && checkedCount === 0 && tasks.length === 0) return null;

  const meta = getMasteryMeta(level);
  const pct = totalCheckable > 0 ? Math.min(100, Math.round((checkedCount / totalCheckable) * 100)) : null;

  return (
    <span className={`ak-chip ak-chip-mastery tone-${meta.tone}`}>
      <span className={`ak-mastery-mini-dot tone-${meta.tone}`} aria-hidden="true" />
      <span>{level > 0 ? meta.short : "En suivi"}</span>
      {pct !== null && checkedCount > 0 && (
        <span className="ak-mastery-mini-pct">· {pct}%</span>
      )}
    </span>
  );
}

/**
 * Panneau personnel de suivi du chapitre (séparé du Programme officiel) :
 * 1. Aiguille de maîtrise (auto-évaluation)
 * 2. Cases à cocher de progression sur les axes du programme du chapitre
 * 3. Espace libre structuré : ajout d'exercices / points à traiter + bloc-notes personnel
 */
export function ChapterTrackerPanel({
  open,
  chapter,
  chapterProgramme,
  progress,
  isLoggedIn,
  syncState, // "idle" | "saving" | "synced" | "local"
  onUpdateProgress,
}) {
  const containerRef = useRef(null);
  const location = useLocation();
  const safe = progress || createEmptyChapterProgress();

  const [newTaskText, setNewTaskText] = useState("");
  const [newTaskKind, setNewTaskKind] = useState("exo");
  const [newTaskPriority, setNewTaskPriority] = useState("normale");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTaskText, setEditingTaskText] = useState("");
  const [noteDraft, setNoteDraft] = useState(safe.personal_note || "");
  const noteTimerRef = useRef(null);

  useEffect(() => {
    setNoteDraft(safe.personal_note || "");
  }, [safe.personal_note, chapter?.id]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.inert = !open;
  }, [open]);

  useEffect(() => {
    return () => {
      if (noteTimerRef.current) clearTimeout(noteTimerRef.current);
    };
  }, []);

  const checkableItems = useMemo(
    () => buildCheckableProgrammeItems(chapterProgramme),
    [chapterProgramme]
  );

  const checkedSet = useMemo(
    () => new Set(Array.isArray(safe.checked_items) ? safe.checked_items : []),
    [safe.checked_items]
  );

  const validCheckedCount = useMemo(
    () => checkableItems.filter((it) => checkedSet.has(it.id)).length,
    [checkableItems, checkedSet]
  );

  const progressPct =
    checkableItems.length > 0
      ? Math.round((validCheckedCount / checkableItems.length) * 100)
      : 0;

  const customTasks = Array.isArray(safe.custom_tasks) ? safe.custom_tasks : [];
  const doneTasksCount = customTasks.filter((t) => t.done).length;

  const redirectTarget = encodeURIComponent(`${location.pathname}${location.search}`);

  const handleMasteryChange = (nextLevel) => {
    onUpdateProgress?.({
      ...safe,
      mastery_level: nextLevel,
    });
  };

  const handleToggleItem = (itemId) => {
    const next = new Set(checkedSet);
    if (next.has(itemId)) next.delete(itemId);
    else next.add(itemId);
    onUpdateProgress?.({
      ...safe,
      checked_items: Array.from(next),
    });
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = newTaskText.trim();
    if (!trimmed) return;
    const task = {
      id: `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      text: trimmed.slice(0, 500),
      kind: newTaskKind,
      priority: newTaskPriority,
      done: false,
      createdAt: new Date().toISOString(),
    };
    onUpdateProgress?.({
      ...safe,
      custom_tasks: [task, ...customTasks],
    });
    setNewTaskText("");
    setNewTaskPriority("normale");
  };

  const handleToggleTask = (taskId) => {
    onUpdateProgress?.({
      ...safe,
      custom_tasks: customTasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)),
    });
  };

  const handleDeleteTask = (taskId) => {
    onUpdateProgress?.({
      ...safe,
      custom_tasks: customTasks.filter((t) => t.id !== taskId),
    });
  };

  const startEditTask = (task) => {
    setEditingTaskId(task.id);
    setEditingTaskText(task.text);
  };

  const saveEditTask = (taskId) => {
    const trimmed = editingTaskText.trim();
    if (!trimmed) {
      setEditingTaskId(null);
      return;
    }
    onUpdateProgress?.({
      ...safe,
      custom_tasks: customTasks.map((t) =>
        t.id === taskId ? { ...t, text: trimmed.slice(0, 500) } : t
      ),
    });
    setEditingTaskId(null);
  };

  const handleNoteChange = (val) => {
    setNoteDraft(val);
    if (noteTimerRef.current) clearTimeout(noteTimerRef.current);
    noteTimerRef.current = setTimeout(() => {
      onUpdateProgress?.({
        ...safe,
        personal_note: val.slice(0, 2000),
      });
    }, 650);
  };

  return (
    <div
      ref={containerRef}
      className={`ak-prog-drawer ${open ? "open" : ""}`}
      aria-hidden={!open}
    >
      <div className="ak-prog-drawer-clip">
        <section className="ak-track-panel" aria-label="Suivi personnel et maîtrise du chapitre">
          {/* En-tête de l'espace personnel */}
          <div className="ak-track-head">
            <div className="ak-track-head-l">
              <span className="ak-track-icon" aria-hidden="true">
                <Target size={15} />
              </span>
              <div>
                <span className="ak-track-kicker">Suivi &amp; Maîtrise</span>
                <span className="ak-track-sub">
                  Évalue ton niveau, coche ta progression et note librement les exercices à travailler.
                </span>
              </div>
            </div>
          </div>

          {!isLoggedIn ? (
            <div className="ak-track-auth-gate">
              <div className="ak-track-auth-preview">
                <MasteryGauge level={0} disabled />
              </div>
              <div className="ak-track-auth-copy">
                <span className="ak-track-auth-badge">
                  <Lock size={12} aria-hidden="true" /> Espace étudiant personnalisé
                </span>
                <h4>Connecte-toi pour suivre ta progression dans chaque chapitre</h4>
                <p>
                  Chaque étudiant inscrit dispose de son propre espace enregistré sur son compte :
                  aiguille de maîtrise par chapitre, cases à cocher du programme et liste libre
                  d&apos;exercices ou de points à retravailler.
                </p>
                <div className="ak-track-auth-actions">
                  <Link to={`/login?redirect=${redirectTarget}`} className="btn btn-primary btn-sm">
                    Se connecter
                  </Link>
                  <Link to={`/signup?redirect=${redirectTarget}`} className="btn btn-secondary btn-sm">
                    Créer mon compte
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="ak-track-content">
              {/* Ligne supérieure : Aiguille de maîtrise + Cases à cocher du programme */}
              <div className="ak-track-grid">
                {/* Carte 1 : Aiguille de maîtrise */}
                <div className="ak-track-card">
                  <div className="ak-track-card-head">
                    <h5>Aiguille de maîtrise</h5>
                    <span className="ak-track-card-meta">Auto-évaluation</span>
                  </div>
                  <MasteryGauge
                    level={safe.mastery_level}
                    onChange={handleMasteryChange}
                  />
                </div>

                {/* Carte 2 : Cases à cocher du programme */}
                <div className="ak-track-card">
                  <div className="ak-track-card-head">
                    <h5>Avancement sur le chapitre</h5>
                    {checkableItems.length > 0 && (
                      <span className="ak-track-pct-badge">
                        {validCheckedCount}/{checkableItems.length} · {progressPct}%
                      </span>
                    )}
                  </div>

                  {checkableItems.length > 0 ? (
                    <>
                      <div
                        className="ak-track-bar"
                        role="progressbar"
                        aria-valuenow={progressPct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label="Progression sur les axes du chapitre"
                      >
                        <div className="ak-track-bar-fill" style={{ width: `${progressPct}%` }} />
                      </div>

                      <div className="ak-track-checklist">
                        {checkableItems.map((item) => {
                          const checked = checkedSet.has(item.id);
                          return (
                            <label
                              key={item.id}
                              className={`ak-track-check-row ${checked ? "is-checked" : ""}`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => handleToggleItem(item.id)}
                                className="ak-track-checkbox"
                              />
                              <span className="ak-track-check-box" aria-hidden="true">
                                {checked && <Check size={12} />}
                              </span>
                              <span className="ak-track-check-txt">
                                <MathText text={item.label} />
                              </span>
                              {item.count > 0 && (
                                <span className="ak-track-check-cnt">{item.count}</span>
                              )}
                            </label>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <p className="ak-track-empty-sub">
                      Utilise la section ci-dessous pour ajouter librement tes exercices et points à travailler.
                    </p>
                  )}
                </div>
              </div>

              {/* Carte 3 : Espace libre structuré — Mes exercices & points à traiter */}
              <div className="ak-track-card ak-track-tasks-card">
                <div className="ak-track-card-head">
                  <div>
                    <h5>Mes exercices &amp; points à traiter</h5>
                    <p className="ak-track-card-desc">
                      Ajoute librement un exercice à refaire, une démonstration, une méthode ou toute remarque personnelle pour ce chapitre.
                    </p>
                  </div>
                  {customTasks.length > 0 && (
                    <span className="ak-track-pct-badge">
                      {doneTasksCount}/{customTasks.length} traité{doneTasksCount > 1 ? "s" : ""}
                    </span>
                  )}
                </div>

                {/* Formulaire d'ajout libre */}
                <form className="ak-track-add-form" onSubmit={handleAddTask}>
                  <div className="ak-track-kind-row" role="group" aria-label="Catégorie et priorité de l'élément">
                    {TASK_KINDS.map((k) => (
                      <button
                        key={k.id}
                        type="button"
                        className={`ak-track-kind-pill kind-${k.id} ${newTaskKind === k.id ? "on" : ""}`}
                        onClick={() => setNewTaskKind(k.id)}
                      >
                        {k.label}
                      </button>
                    ))}
                    <span className="ak-track-prio-sep" aria-hidden="true" />
                    {TASK_PRIORITIES.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        className={`ak-track-prio-pill prio-${p.id} ${newTaskPriority === p.id ? "on" : ""}`}
                        onClick={() => setNewTaskPriority(p.id)}
                        title={`Priorité ${p.label}`}
                      >
                        <span className="ak-track-prio-dot" style={{ background: p.color }} aria-hidden="true" />
                        <span>{p.label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="ak-track-add-row">
                    <input
                      type="text"
                      className="ak-track-input"
                      value={newTaskText}
                      onChange={(e) => setNewTaskText(e.target.value)}
                      placeholder="Ex : Refaire l'exercice 7 du TD 1, revoir le théorème spectral, question à poser au prof…"
                      aria-label="Ajouter un exercice ou un point personnel à traiter"
                      maxLength={500}
                    />
                    <button
                      type="submit"
                      className="ak-track-add-btn"
                      disabled={!newTaskText.trim()}
                    >
                      <Plus size={15} aria-hidden="true" />
                      <span>Ajouter</span>
                    </button>
                  </div>
                </form>

                {/* Liste des éléments personnels */}
                {customTasks.length > 0 ? (
                  <ul className="ak-track-task-list">
                    {customTasks.map((task) => {
                      const kindObj = TASK_KINDS.find((k) => k.id === task.kind) || TASK_KINDS[0];
                      const isEditing = editingTaskId === task.id;
                      return (
                        <li
                          key={task.id}
                          className={`ak-track-task-item ${task.done ? "is-done" : ""}`}
                        >
                          <label className="ak-track-task-check-wrap">
                            <input
                              type="checkbox"
                              checked={task.done}
                              onChange={() => handleToggleTask(task.id)}
                              className="ak-track-checkbox"
                              aria-label={`Marquer comme traité : ${task.text}`}
                            />
                            <span className="ak-track-check-box" aria-hidden="true">
                              {task.done && <Check size={12} />}
                            </span>
                          </label>

                          <span className={`ak-track-task-tag kind-${kindObj.id}`}>
                            {kindObj.label}
                          </span>
                          {task.priority === "haute" && (
                            <span
                              className="ak-track-prio-dot"
                              style={{ background: getPriorityMeta(task.priority).color, flexShrink: 0 }}
                              title="Priorité haute"
                              aria-label="Priorité haute"
                            />
                          )}

                          {isEditing ? (
                            <div className="ak-track-task-edit">
                              <input
                                type="text"
                                className="ak-track-edit-input"
                                value={editingTaskText}
                                onChange={(e) => setEditingTaskText(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    e.preventDefault();
                                    saveEditTask(task.id);
                                  } else if (e.key === "Escape") {
                                    setEditingTaskId(null);
                                  }
                                }}
                                autoFocus
                              />
                              <button
                                type="button"
                                className="ak-track-icon-act is-ok"
                                onClick={() => saveEditTask(task.id)}
                                aria-label="Enregistrer"
                              >
                                <CheckCircle2 size={15} />
                              </button>
                              <button
                                type="button"
                                className="ak-track-icon-act"
                                onClick={() => setEditingTaskId(null)}
                                aria-label="Annuler"
                              >
                                <X size={14} />
                              </button>
                            </div>
                          ) : (
                            <>
                              <span className="ak-track-task-text">{task.text}</span>
                              <div className="ak-track-task-actions">
                                <button
                                  type="button"
                                  className="ak-track-icon-act"
                                  onClick={() => startEditTask(task)}
                                  title="Modifier"
                                  aria-label="Modifier cet élément"
                                >
                                  <PenLine size={13} />
                                </button>
                                <button
                                  type="button"
                                  className="ak-track-icon-act is-del"
                                  onClick={() => handleDeleteTask(task.id)}
                                  title="Supprimer"
                                  aria-label="Supprimer cet élément"
                                >
                                  <Trash size={13} />
                                </button>
                              </div>
                            </>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <div className="ak-track-empty-tasks">
                    Aucun exercice ou élément personnel ajouté pour l&apos;instant dans ce chapitre.
                  </div>
                )}

                {/* Bloc-notes libre optionnel */}
                <div className="ak-track-note-wrap">
                  <label className="ak-track-note-label" htmlFor={`note-${chapter?.id}`}>
                    Bloc-notes personnel du chapitre (pièges à éviter, rappels, méthodes clés)
                  </label>
                  <textarea
                    id={`note-${chapter?.id}`}
                    className="ak-track-note-area"
                    rows={2}
                    value={noteDraft}
                    onChange={(e) => handleNoteChange(e.target.value)}
                    placeholder="Écris ici tes propres remarques ou points d'attention sur ce chapitre…"
                    maxLength={2000}
                  />
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default ChapterTrackerPanel;
