import { supabase } from "../lib/supabase.js";
import { getVideoKey } from "../utils/videoKey.js";

const LOCAL_VIDEO_PREFIX = "ak_video_progress_v1:";
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Lightweight in-memory store + pub/sub so cards update instantly when a video closes
const memoryCache = new Map(); // userId -> { [videoKey]: record }
const listeners = new Set();
let missingTableDetected = false;
const inflightLoads = new Map();

function notifyListeners(userId) {
  const map = memoryCache.get(userId) || {};
  for (const fn of listeners) {
    try {
      fn(userId, map);
    } catch {
      // ignore subscriber errors
    }
  }
}

export function subscribeVideoProgress(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function localKey(userId) {
  return `${LOCAL_VIDEO_PREFIX}${userId || "anon"}`;
}

export function loadLocalVideoProgressMap(userId) {
  if (!userId) return {};
  try {
    const raw = localStorage.getItem(localKey(userId));
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveLocalVideoProgressMap(userId, map) {
  if (!userId) return;
  try {
    localStorage.setItem(localKey(userId), JSON.stringify(map || {}));
  } catch {
    // Ignore storage quota errors
  }
}

function normalizeRecord(raw) {
  if (!raw || typeof raw !== "object") return null;
  const pos = Math.max(0, Number(raw.position_seconds) || 0);
  const dur = Math.max(0, Number(raw.duration_seconds) || 0);
  let pct = Number(raw.progress_percent);
  if (!Number.isFinite(pct) || pct < 0) {
    pct = dur > 0 ? Math.min(100, (pos / dur) * 100) : 0;
  }
  pct = Math.min(100, Math.max(0, pct));
  const completed = Boolean(raw.is_completed) || (dur > 0 && pct >= 92);
  return {
    video_key: String(raw.video_key || ""),
    video_url: String(raw.video_url || ""),
    video_title: String(raw.video_title || ""),
    chapter_key: String(raw.chapter_key || ""),
    branch_id: String(raw.branch_id || ""),
    position_seconds: completed && dur > 0 ? dur : pos,
    duration_seconds: dur,
    progress_percent: completed ? 100 : pct,
    is_completed: completed,
    last_watched_at: raw.last_watched_at || new Date().toISOString(),
    updated_at: raw.updated_at || new Date().toISOString(),
  };
}

function isMissingTableError(error) {
  if (!error) return false;
  const msg = String(error.message || "").toLowerCase();
  return (
    error.code === "42P01" ||
    error.code === "PGRST205" ||
    msg.includes("student_video_progress") ||
    msg.includes("schema cache")
  );
}

/**
 * Synchronous read from memory cache / localStorage.
 */
export function getCachedVideoProgressMap(userId) {
  if (!userId) return {};
  if (!memoryCache.has(userId)) {
    memoryCache.set(userId, loadLocalVideoProgressMap(userId));
  }
  return memoryCache.get(userId) || {};
}

export function getCachedVideoProgress(userId, videoUrlOrKey) {
  if (!userId || !videoUrlOrKey) return null;
  const key = videoUrlOrKey.includes(":") && /^(yt|drive|url):/.test(videoUrlOrKey)
    ? videoUrlOrKey
    : getVideoKey(videoUrlOrKey);
  if (!key) return null;
  const map = getCachedVideoProgressMap(userId);
  return map[key] || null;
}

/**
 * Batch fetches all video progress records for the logged-in user.
 */
export async function fetchAllVideoProgress(userId, { force = false } = {}) {
  if (!userId) return {};

  const localMap = loadLocalVideoProgressMap(userId);
  if (!memoryCache.has(userId)) {
    memoryCache.set(userId, localMap);
  }

  if (missingTableDetected && !force) {
    return memoryCache.get(userId) || localMap;
  }

  if (inflightLoads.has(userId) && !force) {
    return inflightLoads.get(userId);
  }

  const promise = (async () => {
    try {
      const { data, error } = await supabase
        .from("student_video_progress")
        .select(
          "video_key, video_url, video_title, chapter_key, branch_id, position_seconds, duration_seconds, progress_percent, is_completed, last_watched_at, updated_at"
        )
        .eq("user_id", userId)
        .order("last_watched_at", { ascending: false });

      if (error) {
        if (isMissingTableError(error)) {
          missingTableDetected = true;
        }
        return memoryCache.get(userId) || localMap;
      }

      missingTableDetected = false;
      const merged = { ...localMap };
      if (Array.isArray(data)) {
        for (const row of data) {
          if (!row?.video_key) continue;
          const cloudRec = normalizeRecord(row);
          if (!cloudRec) continue;
          const localRec = merged[row.video_key];
          const cloudTs = new Date(cloudRec.updated_at || cloudRec.last_watched_at || 0).getTime();
          const localTs = new Date(localRec?.updated_at || localRec?.last_watched_at || 0).getTime();
          if (!localRec || cloudTs >= localTs) {
            merged[row.video_key] = cloudRec;
          }
        }
      }

      memoryCache.set(userId, merged);
      saveLocalVideoProgressMap(userId, merged);
      notifyListeners(userId);
      return merged;
    } catch {
      return memoryCache.get(userId) || localMap;
    } finally {
      inflightLoads.delete(userId);
    }
  })();

  inflightLoads.set(userId, promise);
  return promise;
}

/**
 * Persists a single video's playback position.
 * Pass `keepalive: true` on pagehide/beforeunload/visibilitychange flushes.
 */
export async function saveVideoProgress({
  userId,
  videoUrl,
  videoKey: providedKey,
  videoTitle = "",
  chapterKey = "",
  branchId = "",
  positionSeconds = 0,
  durationSeconds = 0,
  isCompleted = false,
  forceReset = false,
  keepalive = false,
}) {
  if (!userId) return null;
  const videoKey = providedKey || getVideoKey(videoUrl);
  if (!videoKey) return null;

  const dur = Math.max(0, Number(durationSeconds) || 0);
  const rawPos = Math.max(0, Number(positionSeconds) || 0);
  const pct = forceReset
    ? 0
    : isCompleted
    ? 100
    : dur > 0
    ? Math.min(100, Math.max(0, (rawPos / dur) * 100))
    : 0;
  const completed = forceReset ? false : Boolean(isCompleted) || (dur > 0 && pct >= 92);
  const nowIso = new Date().toISOString();

  const record = {
    video_key: videoKey,
    video_url: String(videoUrl || "").slice(0, 500),
    video_title: String(videoTitle || "").slice(0, 220),
    chapter_key: String(chapterKey || "").slice(0, 140),
    branch_id: String(branchId || "").toLowerCase().slice(0, 40),
    position_seconds: forceReset ? 0 : completed && dur > 0 ? dur : rawPos,
    duration_seconds: dur,
    progress_percent: pct,
    is_completed: completed,
    last_watched_at: nowIso,
    updated_at: nowIso,
  };

  // Immediate optimistic update in memory + localStorage
  const currentMap = { ...getCachedVideoProgressMap(userId), [videoKey]: record };
  memoryCache.set(userId, currentMap);
  saveLocalVideoProgressMap(userId, currentMap);
  notifyListeners(userId);

  if (missingTableDetected) {
    return record;
  }

  const payload = {
    user_id: userId,
    ...record,
  };

  // Best-effort keepalive flush for pagehide / beforeunload / tab hidden
  if (keepalive && SUPABASE_URL && SUPABASE_ANON_KEY) {
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const accessToken = sessionData?.session?.access_token;
      if (accessToken) {
        fetch(
          `${SUPABASE_URL.replace(/\/$/, "")}/rest/v1/student_video_progress?on_conflict=user_id,video_key`,
          {
            method: "POST",
            keepalive: true,
            headers: {
              "Content-Type": "application/json",
              apikey: SUPABASE_ANON_KEY,
              Authorization: `Bearer ${accessToken}`,
              Prefer: "resolution=merge-duplicates,return=minimal",
            },
            body: JSON.stringify(payload),
          }
        ).catch(() => {});
        return record;
      }
    } catch {
      // Fall through to standard upsert
    }
  }

  try {
    const { error } = await supabase
      .from("student_video_progress")
      .upsert(payload, { onConflict: "user_id,video_key" });

    if (error && isMissingTableError(error)) {
      missingTableDetected = true;
    }
  } catch {
    // Local cache already updated
  }

  return record;
}
