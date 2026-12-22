import { useEffect, useState } from "react";
import { Check } from "./Icon.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import {
  getCachedVideoProgress,
  subscribeVideoProgress,
} from "../services/videoProgressService.js";
import { formatVideoTime, getVideoKey } from "../utils/videoKey.js";

/**
 * Lightweight hook returning the latest watch progress record for a video URL/key.
 */
export function useVideoProgress(videoUrlOrKey) {
  const { user } = useAuth();
  const key = videoUrlOrKey ? getVideoKey(videoUrlOrKey) : "";
  const [record, setRecord] = useState(() =>
    user?.id && key ? getCachedVideoProgress(user.id, key) : null
  );

  useEffect(() => {
    if (!user?.id || !key) {
      setRecord(null);
      return;
    }
    setRecord(getCachedVideoProgress(user.id, key));
    return subscribeVideoProgress((uid, map) => {
      if (uid === user.id) {
        setRecord(map?.[key] || null);
      }
    });
  }, [user?.id, key]);

  return record;
}

/**
 * Thin YouTube-style progress bar overlaid on the bottom edge of a video thumbnail.
 * Red (#FF0033) while in progress, emerald (#10b981) when completed.
 */
export function VideoProgressBar({ videoUrl, showBadge = true, className = "" }) {
  const record = useVideoProgress(videoUrl);
  if (!record) return null;

  const pct = Math.min(100, Math.max(0, Number(record.progress_percent) || 0));
  const completed = Boolean(record.is_completed) || pct >= 92;
  const pos = Number(record.position_seconds) || 0;

  if (!completed && pos < 3 && pct < 1) return null;

  return (
    <>
      {showBadge && (
        <span
          className={`ak-vid-prog-badge ${completed ? "is-done" : ""}`}
          aria-label={
            completed
              ? "Vidéo terminée"
              : `Reprise à ${formatVideoTime(pos)}`
          }
        >
          {completed ? (
            <>
              <Check size={10} strokeWidth={3} aria-hidden="true" />
              <span>Vu</span>
            </>
          ) : (
            <span>{formatVideoTime(pos)}</span>
          )}
        </span>
      )}
      <div
        className={`ak-vid-prog-track ${className}`}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(completed ? 100 : pct)}
        aria-label="Progression vidéo"
      >
        <div
          className={`ak-vid-prog-fill ${completed ? "is-done" : ""}`}
          style={{ width: `${completed ? 100 : Math.max(2, pct)}%` }}
        />
      </div>
    </>
  );
}

/**
 * Compact inline pill indicator for text-only video buttons (Concours / Passerelle / Drawers).
 */
export function VideoProgressDot({ videoUrl }) {
  const record = useVideoProgress(videoUrl);
  if (!record) return null;
  const pct = Math.min(100, Math.max(0, Number(record.progress_percent) || 0));
  const completed = Boolean(record.is_completed) || pct >= 92;
  const pos = Number(record.position_seconds) || 0;
  if (!completed && pos < 3 && pct < 1) return null;

  return (
    <span className={`ak-vid-inline-pill ${completed ? "is-done" : ""}`}>
      {completed ? (
        <>
          <Check size={10} strokeWidth={3} aria-hidden="true" />
          <span>Vu</span>
        </>
      ) : (
        <span>{formatVideoTime(pos)}</span>
      )}
    </span>
  );
}

export default VideoProgressBar;
