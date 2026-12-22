import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Check,
  ChevronDown,
  PenLine,
  Play,
  Plus,
  Search,
  Sparkles,
  Trash,
  TrendingUp,
  X,
} from "../components/Icon.jsx";
import MathText from "../components/MathText.jsx";
import SecureVideoModal from "../components/SecureVideoModal.jsx";
import BranchSelectorScreen from "../components/dashboard/BranchSelectorScreen.jsx";
import MiniMasteryNeedle from "../components/dashboard/MiniMasteryNeedle.jsx";
import StudentRemindersStrip from "../components/dashboard/StudentRemindersStrip.jsx";
import StudentAnalyticsPanel from "../components/dashboard/StudentAnalyticsPanel.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import {
  TASK_KINDS,
  TASK_PRIORITIES,
  createEmptyChapterProgress,
  fetchBranchProgress,
  getChapterProgressKey,
  getMasteryMeta,
  getPriorityMeta,
  loadLocalBranchProgress,
  upsertChapterProgress,
} from "../services/studentProgressService.js";
import {
  fetchAllVideoProgress,
  getCachedVideoProgressMap,
  subscribeVideoProgress,
} from "../services/videoProgressService.js";
import {
  DOMAIN_META,
  TRACK_BY_ID,
  getSavedTrackId,
  getStructuredBranchSections,
  saveTrackId,
} from "../utils/trackConfig.js";
import { formatVideoTime } from "../utils/videoKey.js";

/**
 * Single chapter checklist row (Sup or Spé column).
 * Supports tactile completion checkbox, inline MiniMasteryNeedle popover,
 * expandable official sub-notions, and inline notebook drawer (tasks + note).
 */
function ChapterRow({
  chapter,
  progress,
  expanded,
  highlighted,
  onToggleExpand,
  onToggleCompleted,
  onChangeMastery,
  onToggleSubItem,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onSaveNote,
}) {
  const safe = progress || createEmptyChapterProgress();
  const completed = Boolean(safe.is_completed);
  const dom = DOMAIN_META[chapter.domain] || DOMAIN_META.analyse;
  const checkedSet = useMemo(
    () => new Set(Array.isArray(safe.checked_items) ? safe.checked_items : []),
    [safe.checked_items]
  );
  const subTotal = chapter.parties.length;
  const subDone = useMemo(
    () => chapter.parties.filter((p) => checkedSet.has(p.id)).length,
    [chapter.parties, checkedSet]
  );
  const tasks = Array.isArray(safe.custom_tasks) ? safe.custom_tasks : [];
  const pendingTasks = tasks.filter((t) => !t.done).length;

  const [tab, setTab] = useState("programme"); // "programme" | "carnet"
  const [taskText, setTaskText] = useState("");
  const [taskKind, setTaskKind] = useState("exo");
  const [taskPriority, setTaskPriority] = useState("normale");
  const [noteDraft, setNoteDraft] = useState(safe.personal_note || "");
  const noteTimerRef = useRef(null);

  useEffect(() => {
    setNoteDraft(safe.personal_note || "");
  }, [safe.personal_note, chapter.id]);

  useEffect(() => {
    return () => {
      if (noteTimerRef.current) clearTimeout(noteTimerRef.current);
    };
  }, []);

  const handleTaskSubmit = (e) => {
    e.preventDefault();
    const txt = taskText.trim();
    if (!txt) return;
    onAddTask(chapter, { text: txt, kind: taskKind, priority: taskPriority });
    setTaskText("");
    setTaskPriority("normale");
  };

  const handleNoteInput = (val) => {
    setNoteDraft(val);
    if (noteTimerRef.current) clearTimeout(noteTimerRef.current);
    noteTimerRef.current = setTimeout(() => {
      onSaveNote(chapter, val);
    }, 600);
  };

  return (
    <div
      id={`sd-ch-${chapter.branchId}-${chapter.id}`}
      className={`sd-ch-row ${completed ? "is-done" : ""} ${expanded ? "is-open" : ""} ${highlighted ? "is-flash" : ""}`}
    >
      <div className="sd-ch-main">
        {/* Left: clickable title to expand sub-notions */}
        <button
          type="button"
          className="sd-ch-trigger"
          onClick={() => onToggleExpand(chapter.progressKey)}
          aria-expanded={expanded}
        >
          <ChevronDown
            size={14}
            className={`sd-ch-chev ${expanded ? "is-rot" : ""}`}
            aria-hidden="true"
          />
          <span className="sd-ch-code">{chapter.code}</span>
          <span className="sd-ch-title-wrap">
            <span className="sd-ch-title">
              <MathText text={chapter.titre} />
            </span>
            <span className="sd-ch-meta">
              <span className="sd-dom-chip" style={{ "--dom-color": dom.color }}>
                <span className="sd-dot" style={{ background: dom.color }} aria-hidden="true" />
                {dom.short}
              </span>
              {subTotal > 0 && subDone > 0 && !completed && (
                <span className="sd-ch-subcount">{subDone}/{subTotal}</span>
              )}
              {pendingTasks > 0 && (
                <span className="sd-ch-task-badge" title="Exercices / rappels en attente">
                  {pendingTasks} rappel{pendingTasks > 1 ? "s" : ""}
                </span>
              )}
            </span>
          </span>
        </button>

        {/* Right: compact mastery needle + tactile completion checkbox */}
        <div className="sd-ch-controls">
          <MiniMasteryNeedle
            level={safe.mastery_level}
            chapterTitle={chapter.titre}
            onChange={(lvl) => onChangeMastery(chapter, lvl)}
          />
          <button
            type="button"
            role="checkbox"
            aria-checked={completed}
            aria-label={`Marquer « ${chapter.titre} » comme ${completed ? "non terminé" : "terminé"}`}
            className={`sd-checkbox ${completed ? "is-checked" : ""}`}
            onClick={() => onToggleCompleted(chapter, !completed)}
          >
            {completed && <Check size={14} strokeWidth={3} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Expandable Drawer */}
      {expanded && (
        <div className="sd-ch-drawer">
          <div className="sd-ch-drawer-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "programme"}
              className={`sd-dtab ${tab === "programme" ? "on" : ""}`}
              onClick={() => setTab("programme")}
            >
              Programme ({subDone}/{subTotal})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "carnet"}
              className={`sd-dtab ${tab === "carnet" ? "on" : ""}`}
              onClick={() => setTab("carnet")}
            >
              <PenLine size={12} aria-hidden="true" />
              Carnet{tasks.length > 0 ? ` (${tasks.length})` : ""}
            </button>
            <Link
              to={`/cours?annee=${chapter.yearNum}&branche=${chapter.branchId}`}
              className="sd-dtab-link"
            >
              Cours &amp; Vidéos →
            </Link>
          </div>

          {tab === "programme" ? (
            chapter.parties.length > 0 ? (
              <ul className="sd-sub-list">
                {chapter.parties.map((pt) => {
                  const isPtDone = checkedSet.has(pt.id);
                  return (
                    <li key={pt.id}>
                      <label className={`sd-sub-row ${isPtDone ? "is-done" : ""}`}>
                        <input
                          type="checkbox"
                          checked={isPtDone}
                          onChange={() => onToggleSubItem(chapter, pt.id)}
                          className="sd-sr-check"
                        />
                        <span className={`sd-sub-box ${isPtDone ? "is-checked" : ""}`} aria-hidden="true">
                          {isPtDone && <Check size={10} strokeWidth={3} />}
                        </span>
                        <span className="sd-sub-code">{pt.code}</span>
                        <span className="sd-sub-text">
                          <MathText text={pt.titre} />
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="sd-sub-empty">Aucune sous-partie détaillée.</p>
            )
          ) : (
            <div className="sd-carnet">
              <form className="sd-carnet-form" onSubmit={handleTaskSubmit}>
                <input
                  type="text"
                  className="sd-carnet-input"
                  value={taskText}
                  onChange={(e) => setTaskText(e.target.value)}
                  placeholder="Noter un exercice à refaire ou un point à revoir…"
                  maxLength={500}
                />
                <div className="sd-carnet-opts">
                  <div className="sd-carnet-pills">
                    {TASK_KINDS.map((k) => (
                      <button
                        key={k.id}
                        type="button"
                        className={`sd-mini-pill ${taskKind === k.id ? "on" : ""}`}
                        onClick={() => setTaskKind(k.id)}
                      >
                        {k.label}
                      </button>
                    ))}
                    <span className="sd-mini-sep" aria-hidden="true" />
                    {TASK_PRIORITIES.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        className={`sd-mini-pill ${taskPriority === p.id ? "on" : ""}`}
                        onClick={() => setTaskPriority(p.id)}
                      >
                        <span className="sd-dot" style={{ background: p.color }} aria-hidden="true" />
                        {p.label}
                      </button>
                    ))}
                  </div>
                  <button type="submit" className="sd-carnet-add" disabled={!taskText.trim()}>
                    <Plus size={13} aria-hidden="true" /> Ajouter
                  </button>
                </div>
              </form>

              {tasks.length > 0 && (
                <ul className="sd-carnet-list">
                  {tasks.map((t) => {
                    const prio = getPriorityMeta(t.priority);
                    const kind = TASK_KINDS.find((k) => k.id === t.kind) || TASK_KINDS[0];
                    return (
                      <li key={t.id} className={`sd-carnet-item ${t.done ? "is-done" : ""}`}>
                        <button
                          type="button"
                          className="sd-rem-check-circle is-sm"
                          style={{ "--prio-color": prio.color }}
                          onClick={() => onToggleTask(chapter, t.id)}
                          aria-label={`Marquer comme ${t.done ? "non fait" : "fait"} : ${t.text}`}
                        >
                          <Check size={10} strokeWidth={3} className="sd-rem-check-icon" aria-hidden="true" />
                        </button>
                        <span className="sd-carnet-tag">{kind.label}</span>
                        <span className="sd-carnet-text">{t.text}</span>
                        <button
                          type="button"
                          className="sd-carnet-del"
                          onClick={() => onDeleteTask(chapter, t.id)}
                          aria-label="Supprimer"
                        >
                          <Trash size={12} />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}

              <textarea
                className="sd-carnet-note"
                rows={2}
                value={noteDraft}
                onChange={(e) => handleNoteInput(e.target.value)}
                placeholder="Notes personnelles sur ce chapitre (pièges, méthodes clés)…"
                maxLength={2000}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Column panel for one academic year (Sup or Spé).
 */
function YearColumn({
  title,
  subtitle,
  chapters,
  progressMap,
  expandedKeys,
  highlightedId,
  rowHandlers,
}) {
  const total = chapters.length;
  const doneCount = chapters.filter((c) => progressMap[c.progressKey]?.is_completed).length;

  // Group chapters by periodLabel preserving order
  const groups = useMemo(() => {
    const map = new Map();
    for (const ch of chapters) {
      if (!map.has(ch.periodLabel)) map.set(ch.periodLabel, []);
      map.get(ch.periodLabel).push(ch);
    }
    return Array.from(map.entries());
  }, [chapters]);

  return (
    <section className="sd-col" aria-label={title}>
      <header className="sd-col-head">
        <div>
          <h2 className="sd-col-title">{title}</h2>
          <span className="sd-col-sub">{subtitle}</span>
        </div>
        <span className="sd-col-counter">
          <strong>{doneCount}</strong>/{total}
        </span>
      </header>

      {chapters.length === 0 ? (
        <div className="sd-col-empty">
          <Sparkles size={16} aria-hidden="true" /> Aucun chapitre ne correspond à votre filtre.
        </div>
      ) : (
        <div className="sd-col-body">
          {groups.map(([periodName, list]) => (
            <div key={periodName} className="sd-period-group">
              <div className="sd-period-label">{periodName}</div>
              <div className="sd-ch-list">
                {list.map((ch) => (
                  <ChapterRow
                    key={ch.progressKey}
                    chapter={ch}
                    progress={progressMap[ch.progressKey]}
                    expanded={expandedKeys.has(ch.progressKey)}
                    highlighted={highlightedId === `${ch.branchId}-${ch.id}`}
                    {...rowHandlers}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default function StudentDashboard() {
  const { user } = useAuth();
  const userId = user?.id || null;

  const [trackId, setTrackId] = useState(() => getSavedTrackId(userId));
  const [showSelector, setShowSelector] = useState(false);

  const [progressByBranch, setProgressByBranch] = useState({});
  const [videoMap, setVideoMap] = useState(() => (userId ? getCachedVideoProgressMap(userId) : {}));
  const [loading, setLoading] = useState(false);

  const [showAnalytics, setShowAnalytics] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // all | todo | inprogress | done
  const [domainFilter, setDomainFilter] = useState("all"); // all | algebre | analyse | probabilite
  const [mobileYearTab, setMobileYearTab] = useState("sup"); // sup | spe

  const [expandedKeys, setExpandedKeys] = useState(() => new Set());
  const [highlightedId, setHighlightedId] = useState(null);
  const [resumeVideoModal, setResumeVideoModal] = useState(null);

  const loadTimerRef = useRef(null);

  const track = trackId ? TRACK_BY_ID[trackId] : null;

  // Build structured Sup and Spé chapters synchronously for the active track (strict isolation)
  const { supChapters, speChapters, allChapters } = useMemo(() => {
    if (!track) return { supChapters: [], speChapters: [], allChapters: [] };

    const enrich = (branchId, yearNum, yearTag) =>
      getStructuredBranchSections(branchId).map((sec) => ({
        ...sec,
        yearNum,
        yearTag,
        progressKey: getChapterProgressKey(branchId, { titre: sec.titre, id: sec.id }),
      }));

    const sup = enrich(track.supBranchId, 1, track.supLabel);
    const spe = enrich(track.speBranchId, 2, track.speLabel);
    return { supChapters: sup, speChapters: spe, allChapters: [...sup, ...spe] };
  }, [track]);

  // Sync saved track when user changes
  useEffect(() => {
    if (userId) {
      setTrackId(getSavedTrackId(userId));
    }
  }, [userId]);

  // Load progress for ONLY the active track's two branches (no cache race conditions)
  useEffect(() => {
    if (!track || !userId) return;
    let cancelled = false;

    const localSup = loadLocalBranchProgress(userId, track.supBranchId);
    const localSpe = loadLocalBranchProgress(userId, track.speBranchId);
    setProgressByBranch((prev) => ({
      ...prev,
      [track.supBranchId]: localSup,
      [track.speBranchId]: localSpe,
    }));

    const hasCached = Object.keys(localSup).length > 0 || Object.keys(localSpe).length > 0;
    if (loadTimerRef.current) clearTimeout(loadTimerRef.current);
    if (!hasCached) {
      loadTimerRef.current = setTimeout(() => {
        if (!cancelled) setLoading(true);
      }, 180);
    }

    Promise.all([
      fetchBranchProgress(userId, track.supBranchId),
      fetchBranchProgress(userId, track.speBranchId),
    ]).then(([supRes, speRes]) => {
      if (loadTimerRef.current) clearTimeout(loadTimerRef.current);
      if (cancelled) return;
      setProgressByBranch((prev) => ({
        ...prev,
        [track.supBranchId]: supRes.map,
        [track.speBranchId]: speRes.map,
      }));
      setLoading(false);
    });

    return () => {
      cancelled = true;
      if (loadTimerRef.current) clearTimeout(loadTimerRef.current);
    };
  }, [track, userId]);

  // Subscribe to video progress updates
  useEffect(() => {
    if (!userId) return;
    setVideoMap(getCachedVideoProgressMap(userId));
    fetchAllVideoProgress(userId);
    return subscribeVideoProgress((uid, map) => {
      if (uid === userId) setVideoMap({ ...map });
    });
  }, [userId]);

  const handleSelectTrack = useCallback(
    (nextTrackId) => {
      saveTrackId(userId, nextTrackId);
      setTrackId(nextTrackId);
      setShowSelector(false);
      setExpandedKeys(new Set());
      setSearch("");
      setStatusFilter("all");
      setDomainFilter("all");
      setMobileYearTab("sup");
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [userId]
  );

  // Unified optimistic updater writing to state + localStorage + Supabase
  const updateChapterRecord = useCallback(
    async (branchId, chapterKey, chapterTitle, patchOrFn) => {
      if (!userId) return;
      let nextRecord = null;
      setProgressByBranch((prev) => {
        const branchMap = prev[branchId] || {};
        const existing = branchMap[chapterKey] || createEmptyChapterProgress();
        nextRecord =
          typeof patchOrFn === "function"
            ? patchOrFn(existing)
            : { ...existing, ...patchOrFn };
        return {
          ...prev,
          [branchId]: {
            ...branchMap,
            [chapterKey]: nextRecord,
          },
        };
      });

      if (nextRecord) {
        await upsertChapterProgress({
          userId,
          branchId,
          chapterKey,
          chapterTitle,
          record: nextRecord,
        });
      }
    },
    [userId]
  );

  const rowHandlers = useMemo(
    () => ({
      onToggleExpand: (key) => {
        setExpandedKeys((prev) => {
          const next = new Set(prev);
          if (next.has(key)) next.delete(key);
          else next.add(key);
          return next;
        });
      },
      onToggleCompleted: (ch, nextCompleted) => {
        updateChapterRecord(ch.branchId, ch.progressKey, ch.titre, {
          is_completed: nextCompleted,
          completed_at: nextCompleted ? new Date().toISOString() : null,
        });
      },
      onChangeMastery: (ch, nextLevel) => {
        updateChapterRecord(ch.branchId, ch.progressKey, ch.titre, {
          mastery_level: nextLevel,
        });
      },
      onToggleSubItem: (ch, subId) => {
        updateChapterRecord(ch.branchId, ch.progressKey, ch.titre, (cur) => {
          const set = new Set(cur.checked_items || []);
          if (set.has(subId)) set.delete(subId);
          else set.add(subId);
          return { ...cur, checked_items: Array.from(set) };
        });
      },
      onAddTask: (ch, { text, kind, priority }) => {
        const newTask = {
          id: `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          text: text.slice(0, 500),
          kind,
          priority: priority || "normale",
          done: false,
          createdAt: new Date().toISOString(),
        };
        updateChapterRecord(ch.branchId, ch.progressKey, ch.titre, (cur) => ({
          ...cur,
          custom_tasks: [newTask, ...(cur.custom_tasks || [])],
        }));
      },
      onToggleTask: (ch, taskId) => {
        updateChapterRecord(ch.branchId, ch.progressKey, ch.titre, (cur) => ({
          ...cur,
          custom_tasks: (cur.custom_tasks || []).map((t) =>
            t.id === taskId ? { ...t, done: !t.done } : t
          ),
        }));
      },
      onDeleteTask: (ch, taskId) => {
        updateChapterRecord(ch.branchId, ch.progressKey, ch.titre, (cur) => ({
          ...cur,
          custom_tasks: (cur.custom_tasks || []).filter((t) => t.id !== taskId),
        }));
      },
      onSaveNote: (ch, note) => {
        updateChapterRecord(ch.branchId, ch.progressKey, ch.titre, {
          personal_note: String(note || "").slice(0, 2000),
        });
      },
    }),
    [updateChapterRecord]
  );

  // Filtered chapters per column
  const applyFilters = useCallback(
    (list) => {
      const q = search.trim().toLowerCase();
      return list.filter((ch) => {
        if (domainFilter !== "all" && ch.domain !== domainFilter) return false;
        const rec = progressByBranch[ch.branchId]?.[ch.progressKey];
        const isDone = Boolean(rec?.is_completed);
        const hasPartial =
          !isDone &&
          ((rec?.checked_items?.length || 0) > 0 || (rec?.mastery_level || 0) > 0);
        if (statusFilter === "done" && !isDone) return false;
        if (statusFilter === "inprogress" && !hasPartial) return false;
        if (statusFilter === "todo" && (isDone || hasPartial)) return false;
        if (q) {
          const hay = `${ch.code} ${ch.titre} ${ch.parties.map((p) => p.titre).join(" ")}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    },
    [search, domainFilter, statusFilter, progressByBranch]
  );

  const filteredSup = useMemo(() => applyFilters(supChapters), [applyFilters, supChapters]);
  const filteredSpe = useMemo(() => applyFilters(speChapters), [applyFilters, speChapters]);

  // Overall KPI metrics (strictly active track)
  const kpis = useMemo(() => {
    const supTotal = supChapters.length;
    const speTotal = speChapters.length;
    const supDone = supChapters.filter((c) => progressByBranch[c.branchId]?.[c.progressKey]?.is_completed).length;
    const speDone = speChapters.filter((c) => progressByBranch[c.branchId]?.[c.progressKey]?.is_completed).length;
    const total = supTotal + speTotal;
    const done = supDone + speDone;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    const evaluatedLevels = allChapters
      .map((c) => Number(progressByBranch[c.branchId]?.[c.progressKey]?.mastery_level || 0))
      .filter((lvl) => lvl > 0);
    const avgMastery =
      evaluatedLevels.length > 0
        ? evaluatedLevels.reduce((a, b) => a + b, 0) / evaluatedLevels.length
        : 0;

    return { supTotal, speTotal, supDone, speDone, total, done, pct, avgMastery, evalCount: evaluatedLevels.length };
  }, [supChapters, speChapters, allChapters, progressByBranch]);

  // Pending reminders across active track
  const pendingReminders = useMemo(() => {
    const list = [];
    for (const ch of allChapters) {
      const rec = progressByBranch[ch.branchId]?.[ch.progressKey];
      const tasks = Array.isArray(rec?.custom_tasks) ? rec.custom_tasks : [];
      for (const t of tasks) {
        if (!t.done) {
          list.push({
            task: t,
            branchId: ch.branchId,
            sectionId: ch.id,
            chapterKey: ch.progressKey,
            chapterTitle: ch.titre,
            chapterShort: ch.titre.length > 34 ? `${ch.titre.slice(0, 34)}…` : ch.titre,
            chapterCode: ch.code,
            yearTag: ch.yearTag,
          });
        }
      }
    }
    return list;
  }, [allChapters, progressByBranch]);

  // Video watch stats across user account
  const videoStats = useMemo(() => {
    const entries = Object.values(videoMap || {});
    if (entries.length === 0) return { started: 0, completed: 0, lastVideo: null };
    const completed = entries.filter((v) => v.is_completed).length;
    const started = entries.filter((v) => !v.is_completed && (v.position_seconds || 0) >= 3).length;
    const sorted = [...entries].sort(
      (a, b) => new Date(b.last_watched_at || 0).getTime() - new Date(a.last_watched_at || 0).getTime()
    );
    return { started, completed, lastVideo: sorted[0] || null };
  }, [videoMap]);

  const handleJumpToChapter = useCallback((branchId, sectionId) => {
    const target = allChapters.find((c) => c.branchId === branchId && c.id === sectionId);
    if (!target) return;
    setMobileYearTab(target.yearNum === 2 ? "spe" : "sup");
    setExpandedKeys((prev) => new Set(prev).add(target.progressKey));
    const domId = `${branchId}-${sectionId}`;
    setHighlightedId(domId);
    setTimeout(() => {
      const el = document.getElementById(`sd-ch-${domId}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
    setTimeout(() => setHighlightedId((cur) => (cur === domId ? null : cur)), 2000);
  }, [allChapters]);

  const handleCompleteReminder = useCallback(
    (branchId, chapterKey, chapterTitle, taskId) => {
      updateChapterRecord(branchId, chapterKey, chapterTitle, (cur) => ({
        ...cur,
        custom_tasks: (cur.custom_tasks || []).map((t) =>
          t.id === taskId ? { ...t, done: true } : t
        ),
      }));
    },
    [updateChapterRecord]
  );

  // First-visit or manual branch selection gate
  if (!track || showSelector) {
    return (
      <BranchSelectorScreen
        currentTrackId={trackId}
        onSelect={handleSelectTrack}
        onCancel={track ? () => setShowSelector(false) : null}
      />
    );
  }

  const avgMeta = getMasteryMeta(Math.round(kpis.avgMastery));
  const firstName =
    typeof user?.name === "string" && user.name.trim()
      ? user.name.trim().split(/\s+/)[0]
      : "";
  const continueVideo =
    videoStats.lastVideo && !videoStats.lastVideo.is_completed && videoStats.lastVideo.video_url
      ? videoStats.lastVideo
      : null;

  return (
    <div className="sd-page">
      {/* Compact Header */}
      <header className="sd-header">
        <div className="sd-header-l">
          <h1 className="sd-title">
            {firstName ? `Bonjour, ${firstName}` : "Mon tableau de bord"}
          </h1>
          <p className="sd-subtitle">Programme officiel de Mathématiques</p>
        </div>

        <div className="sd-header-r">
          <button
            type="button"
            className={`sd-pill-btn ${showAnalytics ? "is-active" : ""}`}
            onClick={() => setShowAnalytics((v) => !v)}
            aria-expanded={showAnalytics}
          >
            <TrendingUp size={15} aria-hidden="true" />
            <span>Analyser</span>
          </button>

          <span className="sd-branch-pill" style={{ "--track-accent": track.accent }}>
            Filière {track.label}
          </span>

          <button
            type="button"
            className="sd-ghost-btn"
            onClick={() => setShowSelector(true)}
          >
            Changer de branche
          </button>
        </div>
      </header>

      {/* Apple Reminders-style collapsible strip (hidden when empty) */}
      <StudentRemindersStrip
        reminders={pendingReminders}
        allChapters={allChapters}
        onCompleteTask={handleCompleteReminder}
        onAddReminder={rowHandlers.onAddTask}
        onJumpToChapter={handleJumpToChapter}
      />

      {/* KPI Strip with native <progress> circular ring & linear Sup/Spé bars */}
      <section className="sd-kpi-strip" aria-label="Synthèse de progression">
        <div className="sd-kpi-ring-block">
          <div className="sd-ring-wrap" style={{ "--val": kpis.pct }}>
            <progress
              className="sd-ring-progress"
              value={kpis.done}
              max={Math.max(1, kpis.total)}
              aria-label={`Avancement global : ${kpis.pct}%`}
            />
            <span className="sd-ring-label">{kpis.pct}%</span>
          </div>
          <div className="sd-kpi-ring-meta">
            <div className="sd-kpi-big">
              <strong>{kpis.done}</strong>
              <span>/ {kpis.total} chapitres</span>
            </div>
            <div className="sd-kpi-caption">Progression globale</div>
          </div>
        </div>

        <div className="sd-kpi-bars">
          <div className="sd-kpi-bar-row">
            <div className="sd-kpi-bar-top">
              <span className="sd-kpi-bar-lbl">Sup · {track.supLabel}</span>
              <span className="sd-kpi-bar-val">{kpis.supDone}/{kpis.supTotal}</span>
            </div>
            <progress
              className="sd-lin-prog is-sup"
              value={kpis.supDone}
              max={Math.max(1, kpis.supTotal)}
              aria-label={`Progression ${track.supLabel}`}
            />
          </div>
          <div className="sd-kpi-bar-row">
            <div className="sd-kpi-bar-top">
              <span className="sd-kpi-bar-lbl">Spé · {track.speLabel}</span>
              <span className="sd-kpi-bar-val">{kpis.speDone}/{kpis.speTotal}</span>
            </div>
            <progress
              className="sd-lin-prog is-spe"
              value={kpis.speDone}
              max={Math.max(1, kpis.speTotal)}
              aria-label={`Progression ${track.speLabel}`}
            />
          </div>
        </div>

        <div className="sd-kpi-mastery">
          <MiniMasteryNeedle
            level={Math.round(kpis.avgMastery)}
            chapterTitle="Moyenne générale"
            showValue={false}
            onChange={() => setShowAnalytics(true)}
          />
          <div>
            <div className={`sd-kpi-mastery-lbl tone-${avgMeta.tone}`}>
              {kpis.evalCount > 0 ? `${kpis.avgMastery.toFixed(1)} / 4` : "Non évalué"}
            </div>
            <div className="sd-kpi-caption">
              {kpis.evalCount > 0
                ? `Sur ${kpis.evalCount} évalué${kpis.evalCount > 1 ? "s" : ""}`
                : "Maîtrise moyenne"}
            </div>
          </div>
        </div>

        {continueVideo && (
          <button
            type="button"
            className="sd-kpi-resume"
            onClick={() => setResumeVideoModal(continueVideo)}
          >
            <span className="sd-kpi-resume-ic" aria-hidden="true">
              <Play size={13} style={{ fill: "currentColor", marginLeft: 1 }} />
            </span>
            <span className="sd-kpi-resume-txt">
              <span className="sd-kpi-resume-k">Reprendre · {formatVideoTime(continueVideo.position_seconds)}</span>
              <span className="sd-kpi-resume-t">{continueVideo.video_title || "Dernière vidéo"}</span>
            </span>
          </button>
        )}
      </section>

      {/* Collapsible Analytics Panel */}
      {showAnalytics && (
        <StudentAnalyticsPanel
          allChapters={allChapters}
          progressMapByBranch={progressByBranch}
          videoStats={videoStats}
          onJumpToChapter={handleJumpToChapter}
          onResumeVideo={(v) => setResumeVideoModal(v)}
        />
      )}

      {/* Subtle Filter Toolbar */}
      <div className="sd-toolbar">
        <div className="sd-search-box">
          <Search size={15} className="sd-search-ic" aria-hidden="true" />
          <input
            type="search"
            className="sd-search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un chapitre ou une notion…"
            aria-label="Rechercher un chapitre"
          />
          {search && (
            <button
              type="button"
              className="sd-search-clear"
              onClick={() => setSearch("")}
              aria-label="Effacer la recherche"
            >
              <X size={13} />
            </button>
          )}
        </div>

        <div className="sd-filter-pills" role="group" aria-label="Filtrer par statut">
          {[
            { id: "all", label: "Tous" },
            { id: "todo", label: "À faire" },
            { id: "inprogress", label: "En cours" },
            { id: "done", label: "Terminés" },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              className={`sd-filter-pill ${statusFilter === s.id ? "on" : ""}`}
              onClick={() => setStatusFilter(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="sd-filter-pills" role="group" aria-label="Filtrer par domaine">
          <button
            type="button"
            className={`sd-filter-pill ${domainFilter === "all" ? "on" : ""}`}
            onClick={() => setDomainFilter("all")}
          >
            Tous domaines
          </button>
          {Object.values(DOMAIN_META).map((d) => (
            <button
              key={d.id}
              type="button"
              className={`sd-filter-pill ${domainFilter === d.id ? "on" : ""}`}
              onClick={() => setDomainFilter((prev) => (prev === d.id ? "all" : d.id))}
            >
              <span className="sd-dot" style={{ background: d.color }} aria-hidden="true" />
              {d.short}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Sup / Spé Segmented Switcher */}
      <div className="sd-mobile-tabs" role="tablist" aria-label="Choisir l'année">
        <button
          type="button"
          role="tab"
          aria-selected={mobileYearTab === "sup"}
          className={`sd-mob-tab ${mobileYearTab === "sup" ? "on" : ""}`}
          onClick={() => setMobileYearTab("sup")}
        >
          {track.supLabel} ({kpis.supDone}/{kpis.supTotal})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobileYearTab === "spe"}
          className={`sd-mob-tab ${mobileYearTab === "spe" ? "on" : ""}`}
          onClick={() => setMobileYearTab("spe")}
        >
          {track.speLabel} ({kpis.speDone}/{kpis.speTotal})
        </button>
      </div>

      {loading ? (
        <div className="sd-loading">
          <span className="spinner" />
        </div>
      ) : (
        /* 2-Column Official Programme Grid (Sup | Spé) */
        <div className={`sd-grid mob-show-${mobileYearTab}`}>
          <div className="sd-col-wrap is-sup">
            <YearColumn
              title={`Maths ${track.supLabel}`}
              subtitle="1re année (Sup)"
              chapters={filteredSup}
              progressMap={progressByBranch[track.supBranchId] || {}}
              expandedKeys={expandedKeys}
              highlightedId={highlightedId}
              rowHandlers={rowHandlers}
            />
          </div>
          <div className="sd-col-wrap is-spe">
            <YearColumn
              title={`Maths ${track.speLabel}`}
              subtitle="2e année (Spé)"
              chapters={filteredSpe}
              progressMap={progressByBranch[track.speBranchId] || {}}
              expandedKeys={expandedKeys}
              highlightedId={highlightedId}
              rowHandlers={rowHandlers}
            />
          </div>
        </div>
      )}

      {resumeVideoModal && (
        <SecureVideoModal
          videoUrl={resumeVideoModal.video_url}
          title={resumeVideoModal.video_title || "Reprise de la séance"}
          chapterKey={resumeVideoModal.chapter_key}
          branchId={resumeVideoModal.branch_id}
          onClose={() => setResumeVideoModal(null)}
        />
      )}
    </div>
  );
}
