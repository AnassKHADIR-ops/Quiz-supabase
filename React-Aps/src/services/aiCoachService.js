import {
  getSavedTrackId,
  getStructuredBranchSections,
  TRACK_BY_ID,
} from "../utils/trackConfig.js";
import {
  getChapterProgressKey,
  getPriorityMeta,
  loadLocalBranchProgress,
} from "./studentProgressService.js";
import { getCachedVideoProgressMap } from "./videoProgressService.js";
import { getRecentLiveAdditions, searchLiveCatalog } from "./aiCatalogBridge.js";
import { formatVideoTime } from "../utils/videoKey.js";

const NUDGE_DISMISS_PREFIX = "ak_ai_nudge_dismissed_v2:";
const NUDGE_COOLDOWN_MS = 25 * 60 * 1000; // 25 minutes quiet period after dismiss

/**
 * Reads the student's live progress snapshot (zero network wait — synchronous cache read).
 */
export function buildStudentSnapshot(userId) {
  const trackId = getSavedTrackId(userId) || null;
  const track = trackId ? TRACK_BY_ID[trackId] : null;
  const videoMap = userId ? getCachedVideoProgressMap(userId) : {};
  const videos = Object.values(videoMap || {});
  const inProgressVideos = videos
    .filter((v) => !v.is_completed && (v.position_seconds || 0) >= 3 && v.video_url)
    .sort((a, b) => new Date(b.last_watched_at || 0).getTime() - new Date(a.last_watched_at || 0).getTime());
  const completedVideosCount = videos.filter((v) => v.is_completed).length;

  if (!track || !userId) {
    return {
      track: null,
      total: 0,
      done: 0,
      pct: 0,
      supDone: 0,
      supTotal: 0,
      speDone: 0,
      speTotal: 0,
      weakChapters: [],
      mediumChapters: [],
      nextChapters: [],
      pendingTasks: [],
      inProgressVideos,
      completedVideosCount,
    };
  }

  const supMap = loadLocalBranchProgress(userId, track.supBranchId);
  const speMap = loadLocalBranchProgress(userId, track.speBranchId);

  const enrich = (branchId, yearLabel, map) =>
    getStructuredBranchSections(branchId).map((sec) => {
      const progressKey = getChapterProgressKey(branchId, { titre: sec.titre, id: sec.id });
      const rec = map[progressKey] || {};
      return {
        ...sec,
        yearLabel,
        progressKey,
        isCompleted: Boolean(rec.is_completed),
        mastery: Number(rec.mastery_level || 0),
        checkedCount: Array.isArray(rec.checked_items) ? rec.checked_items.length : 0,
        tasks: Array.isArray(rec.custom_tasks) ? rec.custom_tasks.filter((t) => !t.done) : [],
      };
    });

  const supList = enrich(track.supBranchId, track.supLabel, supMap);
  const speList = enrich(track.speBranchId, track.speLabel, speMap);
  const all = [...supList, ...speList];

  const supDone = supList.filter((c) => c.isCompleted).length;
  const speDone = speList.filter((c) => c.isCompleted).length;
  const done = supDone + speDone;
  const total = all.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const weakChapters = all.filter((c) => c.mastery === 1);
  const mediumChapters = all.filter((c) => c.mastery === 2 && !c.isCompleted);
  const nextChapters = all.filter((c) => !c.isCompleted && c.mastery === 0).slice(0, 6);

  const pendingTasks = [];
  for (const ch of all) {
    for (const t of ch.tasks) {
      pendingTasks.push({
        task: t,
        chapterTitle: ch.titre,
        chapterCode: ch.code,
        yearLabel: ch.yearLabel,
        branchId: ch.branchId,
      });
    }
  }
  pendingTasks.sort((a, b) => {
    const pa = getPriorityMeta(a.task.priority).rank;
    const pb = getPriorityMeta(b.task.priority).rank;
    if (pa !== pb) return pa - pb;
    return new Date(b.task.createdAt || 0).getTime() - new Date(a.task.createdAt || 0).getTime();
  });

  return {
    track,
    total,
    done,
    pct,
    supDone,
    supTotal: supList.length,
    speDone,
    speTotal: speList.length,
    weakChapters,
    mediumChapters,
    nextChapters,
    pendingTasks,
    inProgressVideos,
    completedVideosCount,
  };
}

/**
 * Compact structured payload sent to `/api/ai/chat` so the LLM genuinely knows
 * the student's exact situation, weak points, pending exercises, and video timestamps.
 */
export function buildStudentAiContext(userId) {
  const s = buildStudentSnapshot(userId);
  return {
    trackLabel: s.track ? `${s.track.fullLabel}` : "",
    trackId: s.track?.id || "",
    pct: s.pct,
    done: s.done,
    total: s.total,
    supProgress: s.track ? `${s.track.supLabel} ${s.supDone}/${s.supTotal}` : "",
    speProgress: s.track ? `${s.track.speLabel} ${s.speDone}/${s.speTotal}` : "",
    weakChapters: s.weakChapters.slice(0, 5).map((c) => `${c.yearLabel} ${c.code} ${c.titre}`),
    mediumChapters: s.mediumChapters.slice(0, 5).map((c) => `${c.yearLabel} ${c.code} ${c.titre}`),
    nextChapters: s.nextChapters.slice(0, 4).map((c) => `${c.yearLabel} ${c.code} ${c.titre}`),
    pendingTasks: s.pendingTasks.slice(0, 6).map((p) => ({
      text: p.task.text.slice(0, 120),
      chapter: `${p.yearLabel} ${p.chapterCode}`,
      priority: p.task.priority || "normale",
    })),
    videosInProgress: s.inProgressVideos.slice(0, 3).map((v) => ({
      title: v.video_title || "Vidéo de cours",
      position: formatVideoTime(v.position_seconds),
      percent: Math.round(v.progress_percent || 0),
    })),
    completedVideosCount: s.completedVideosCount,
  };
}

/**
 * Generates an actionable 4-step "Ultimate Preparation Plan" tailored to the student's live progress.
 */
export function buildUltimatePrepPlan(userId) {
  const s = buildStudentSnapshot(userId);
  const branchHint = s.track?.speBranchId || s.track?.supBranchId || "";
  const steps = [];

  // Step 1: Resume paused video immediately
  if (s.inProgressVideos.length > 0) {
    const v = s.inProgressVideos[0];
    steps.push({
      id: "step-resume-video",
      phase: "1. Reprise immédiate",
      title: `Reprendre « ${v.video_title || "ta dernière vidéo"} »`,
      detail: `Arrêté à ${formatVideoTime(v.position_seconds)} (${Math.round(v.progress_percent || 0)}%). Termine-la avant de passer à la suite.`,
      actionLabel: `Reprendre à ${formatVideoTime(v.position_seconds)}`,
      action: {
        kind: "video",
        title: v.video_title || "Reprise vidéo",
        videoUrl: v.video_url,
        startSeconds: Math.floor(v.position_seconds || 0),
        chapterKey: v.chapter_key,
        branchId: v.branch_id,
      },
    });
  }

  // Step 2: Top priority reminder task
  if (s.pendingTasks.length > 0) {
    const top = s.pendingTasks[0];
    const matched = searchLiveCatalog(top.chapterTitle, top.branchId, 1)[0] || null;
    steps.push({
      id: "step-top-task",
      phase: s.inProgressVideos.length > 0 ? "2. Rappel prioritaire" : "1. Rappel prioritaire",
      title: top.task.text,
      detail: `${top.yearLabel} · ${top.chapterCode} ${top.chapterTitle}`,
      actionLabel: matched?.kind === "video" ? "Ouvrir la vidéo" : "Voir mon suivi",
      action: matched || { kind: "dashboard", href: "/mon-suivi", title: "Mon suivi" },
    });
  }

  // Step 3: Weakest chapter consolidation
  const focusChapter = s.weakChapters[0] || s.mediumChapters[0] || s.nextChapters[0] || null;
  if (focusChapter) {
    const matched = searchLiveCatalog(focusChapter.titre, focusChapter.branchId, 2);
    const bestRes = matched[0] || {
      kind: "chapter",
      href: `/cours?annee=${focusChapter.yearLabel === s.track?.speLabel ? 2 : 1}&branche=${focusChapter.branchId}`,
      title: focusChapter.titre,
    };
    steps.push({
      id: "step-focus-ch",
      phase: `${steps.length + 1}. Consolidation ciblée`,
      title: `${focusChapter.yearLabel} · ${focusChapter.code} ${focusChapter.titre}`,
      detail:
        focusChapter.mastery === 1
          ? "Niveau Faible (1/4) — reprenez la fiche de cours et les exercices classiques."
          : focusChapter.mastery === 2
          ? "Niveau Moyen (2/4) — consolidez avec 2 exercices de synthèse / TD."
          : "Prochain chapitre au programme à démarrer.",
      actionLabel: bestRes.kind === "pdf" ? "Ouvrir le PDF" : bestRes.kind === "video" ? "Voir la vidéo" : "Ouvrir le cours",
      action: bestRes,
    });
  }

  // Step 4: Exam / Concours readiness
  steps.push({
    id: "step-concours",
    phase: `${steps.length + 1}. Entraînement concours`,
    title: "S'entraîner sur des annales corrigées",
    detail: "Consolide les réflexes de rédaction avec un sujet CNC, Mines-Ponts ou Centrale.",
    actionLabel: "Ouvrir les concours",
    action: { kind: "concours", href: "/concours-cpge", title: "Annales Concours CPGE" },
  });

  return {
    snapshot: s,
    steps,
    recentAdditions: getRecentLiveAdditions(branchHint, 4),
  };
}

/**
 * Computes a gentle, high-value proactive notification nudge (video resume, priority reminder,
 * weak chapter, or newly synced resource), respecting a per-nudge cooldown so it never annoys students.
 */
export function getProactiveCoachNudge(userId) {
  const s = buildStudentSnapshot(userId);
  let candidate = null;

  if (s.inProgressVideos.length > 0) {
    const v = s.inProgressVideos[0];
    const mmss = formatVideoTime(v.position_seconds);
    candidate = {
      id: `resume-${v.video_key || v.video_url}`,
      eyebrow: "Reprise vidéo",
      title: `Tu t'es arrêté à ${mmss}`,
      sub: `${(v.video_title || "Dernière séance").slice(0, 46)} — reprendre maintenant ?`,
      ctaType: "video",
      action: {
        kind: "video",
        title: v.video_title || "Reprise vidéo",
        videoUrl: v.video_url,
        startSeconds: Math.floor(v.position_seconds || 0),
        chapterKey: v.chapter_key,
        branchId: v.branch_id,
      },
    };
  } else if (s.pendingTasks.some((p) => p.task.priority === "haute")) {
    const top = s.pendingTasks.find((p) => p.task.priority === "haute");
    candidate = {
      id: `task-${top.task.id}`,
      eyebrow: "Rappel prioritaire",
      title: top.task.text.slice(0, 44),
      sub: `${top.yearLabel} · ${top.chapterCode} — voir ton plan du jour.`,
      ctaType: "plan",
    };
  } else if (s.weakChapters.length > 0) {
    const ch = s.weakChapters[0];
    candidate = {
      id: `weak-${ch.id}`,
      eyebrow: "Plan de révision",
      title: `Consolider ${ch.code} ${ch.titre.slice(0, 26)}`,
      sub: "Niveau Faible (1/4) — ton Mentor t'a préparé un plan ciblé.",
      ctaType: "plan",
    };
  } else if (s.track) {
    candidate = {
      id: `track-plan-${s.track.id}-${s.done}`,
      eyebrow: `Coach ${s.track.label}`,
      title: `${s.pct}% du programme validé`,
      sub: "Ouvre ton plan de préparation ultime et les bonnes ressources.",
      ctaType: "plan",
    };
  } else {
    candidate = {
      id: "default-mentor",
      eyebrow: "Mentor Maths CPGE",
      title: "Besoin d'aide ou d'un plan\u00A0?",
      sub: "Je connais les cours, vidéos, PDF et ton avancement.",
      ctaType: "chat",
    };
  }

  // Respect cooldown per nudge id
  try {
    const raw = localStorage.getItem(`${NUDGE_DISMISS_PREFIX}${userId || "guest"}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.id === candidate.id && Date.now() - Number(parsed.at || 0) < NUDGE_COOLDOWN_MS) {
        return null;
      }
    }
  } catch {
    // ignore
  }

  return candidate;
}

export function dismissCoachNudge(userId, nudgeId) {
  try {
    localStorage.setItem(
      `${NUDGE_DISMISS_PREFIX}${userId || "guest"}`,
      JSON.stringify({ id: nudgeId, at: Date.now() })
    );
  } catch {
    // ignore
  }
}
