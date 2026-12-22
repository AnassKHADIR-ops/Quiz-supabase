import { useMemo, useState } from "react";
import { Check, ChevronDown, Plus, Sparkles } from "../Icon.jsx";
import {
  TASK_KINDS,
  TASK_PRIORITIES,
  getPriorityMeta,
} from "../../services/studentProgressService.js";

/**
 * Collapsible Apple Reminders-style strip showing pending custom_tasks across the active track.
 * Hidden automatically when there are zero pending reminders.
 */
export default function StudentRemindersStrip({
  reminders = [],
  allChapters = [],
  onCompleteTask,
  onAddReminder,
  onJumpToChapter,
}) {
  const [expanded, setExpanded] = useState(false);
  const [kindFilter, setKindFilter] = useState("all");
  const [prioFilter, setPrioFilter] = useState("all");
  const [showAddForm, setShowAddForm] = useState(false);
  const [draftText, setDraftText] = useState("");
  const [draftKind, setDraftKind] = useState("exo");
  const [draftPriority, setDraftPriority] = useState("normale");
  const [draftChapterKey, setDraftChapterKey] = useState("");

  const sorted = useMemo(() => {
    return [...reminders].sort((a, b) => {
      const pa = getPriorityMeta(a.task.priority).rank;
      const pb = getPriorityMeta(b.task.priority).rank;
      if (pa !== pb) return pa - pb;
      return new Date(b.task.createdAt || 0).getTime() - new Date(a.task.createdAt || 0).getTime();
    });
  }, [reminders]);

  const filtered = useMemo(() => {
    return sorted.filter((r) => {
      if (kindFilter !== "all" && r.task.kind !== kindFilter) return false;
      if (prioFilter !== "all" && (r.task.priority || "normale") !== prioFilter) return false;
      return true;
    });
  }, [sorted, kindFilter, prioFilter]);

  if (sorted.length === 0) return null;

  const top = sorted[0];
  const topPrio = getPriorityMeta(top.task.priority);

  const handleSubmit = (e) => {
    e.preventDefault();
    const txt = draftText.trim();
    if (!txt) return;
    const targetKey = draftChapterKey || top.chapterKey;
    const targetCh = allChapters.find((c) => c.progressKey === targetKey);
    if (!targetCh) return;
    onAddReminder?.(targetCh, {
      text: txt,
      kind: draftKind,
      priority: draftPriority,
    });
    setDraftText("");
    setShowAddForm(false);
  };

  return (
    <section
      className={`sd-reminders ${expanded ? "is-open" : ""}`}
      aria-label="Rappels d'exercices et points à revoir"
    >
      {/* Sleek single-line collapsed bar */}
      <div className="sd-rem-bar">
        <button
          type="button"
          className="sd-rem-check-circle"
          style={{ "--prio-color": topPrio.color }}
          onClick={() => onCompleteTask?.(top.branchId, top.chapterKey, top.chapterTitle, top.task.id)}
          aria-label={`Marquer comme fait : ${top.task.text}`}
          title="Terminer ce rappel"
        >
          <Check size={12} strokeWidth={3} className="sd-rem-check-icon" aria-hidden="true" />
        </button>

        <button
          type="button"
          className="sd-rem-summary"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
        >
          <span className="sd-rem-badge">Rappel</span>
          <span className="sd-rem-top-text">{top.task.text}</span>
          <span className="sd-rem-top-ch">{top.chapterCode} · {top.chapterShort}</span>
        </button>

        <div className="sd-rem-actions">
          <button
            type="button"
            className="sd-rem-toggle"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
          >
            <span>Voir ({sorted.length})</span>
            <ChevronDown size={14} className={`sd-rem-chev ${expanded ? "is-rot" : ""}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Expandable Reminders drawer */}
      {expanded && (
        <div className="sd-rem-body">
          <div className="sd-rem-filters">
            <div className="sd-rem-filter-group">
              <button
                type="button"
                className={`sd-mini-pill ${kindFilter === "all" ? "on" : ""}`}
                onClick={() => setKindFilter("all")}
              >
                Tous
              </button>
              {TASK_KINDS.map((k) => (
                <button
                  key={k.id}
                  type="button"
                  className={`sd-mini-pill ${kindFilter === k.id ? "on" : ""}`}
                  onClick={() => setKindFilter(k.id)}
                >
                  {k.label}
                </button>
              ))}
            </div>

            <div className="sd-rem-filter-group">
              {TASK_PRIORITIES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`sd-mini-pill ${prioFilter === p.id ? "on" : ""}`}
                  onClick={() => setPrioFilter((prev) => (prev === p.id ? "all" : p.id))}
                >
                  <span className="sd-dot" style={{ background: p.color }} aria-hidden="true" />
                  {p.label}
                </button>
              ))}
              <button
                type="button"
                className="sd-rem-add-trigger"
                onClick={() => {
                  setShowAddForm((v) => !v);
                  if (!draftChapterKey && top) setDraftChapterKey(top.chapterKey);
                }}
              >
                <Plus size={13} aria-hidden="true" />
                <span>Nouveau</span>
              </button>
            </div>
          </div>

          {showAddForm && (
            <form className="sd-rem-add-form" onSubmit={handleSubmit}>
              <input
                type="text"
                className="sd-rem-input"
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                placeholder="Ex : Refaire l'exercice 4 sur les séries alternées…"
                maxLength={500}
                autoFocus
              />
              <select
                className="sd-rem-select"
                value={draftChapterKey || top.chapterKey}
                onChange={(e) => setDraftChapterKey(e.target.value)}
                aria-label="Chapitre associé"
              >
                {allChapters.map((c) => (
                  <option key={c.progressKey} value={c.progressKey}>
                    {c.yearTag} · {c.code} {c.titre.slice(0, 42)}
                  </option>
                ))}
              </select>
              <select
                className="sd-rem-select"
                value={draftKind}
                onChange={(e) => setDraftKind(e.target.value)}
                aria-label="Type"
              >
                {TASK_KINDS.map((k) => (
                  <option key={k.id} value={k.id}>{k.label}</option>
                ))}
              </select>
              <select
                className="sd-rem-select"
                value={draftPriority}
                onChange={(e) => setDraftPriority(e.target.value)}
                aria-label="Priorité"
              >
                {TASK_PRIORITIES.map((p) => (
                  <option key={p.id} value={p.id}>{p.label}</option>
                ))}
              </select>
              <button type="submit" className="sd-rem-save-btn" disabled={!draftText.trim()}>
                Ajouter
              </button>
            </form>
          )}

          {filtered.length === 0 ? (
            <p className="sd-rem-empty">
              <Sparkles size={14} aria-hidden="true" /> Aucun rappel ne correspond à ce filtre.
            </p>
          ) : (
            <ul className="sd-rem-list">
              {filtered.map((item) => {
                const prio = getPriorityMeta(item.task.priority);
                const kind = TASK_KINDS.find((k) => k.id === item.task.kind) || TASK_KINDS[0];
                return (
                  <li key={`${item.chapterKey}-${item.task.id}`} className="sd-rem-row">
                    <button
                      type="button"
                      className="sd-rem-check-circle"
                      style={{ "--prio-color": prio.color }}
                      onClick={() =>
                        onCompleteTask?.(item.branchId, item.chapterKey, item.chapterTitle, item.task.id)
                      }
                      aria-label={`Terminer : ${item.task.text}`}
                    >
                      <Check size={11} strokeWidth={3} className="sd-rem-check-icon" aria-hidden="true" />
                    </button>
                    <div className="sd-rem-row-main">
                      <span className="sd-rem-row-text">{item.task.text}</span>
                      <div className="sd-rem-row-meta">
                        <span className="sd-rem-kind">{kind.label}</span>
                        {item.task.priority === "haute" && (
                          <span className="sd-rem-prio-tag">Priorité haute</span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="sd-rem-jump"
                      onClick={() => onJumpToChapter?.(item.branchId, item.sectionId)}
                    >
                      {item.yearTag} · {item.chapterCode}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
