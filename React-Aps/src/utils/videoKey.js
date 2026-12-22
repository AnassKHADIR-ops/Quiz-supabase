import { extractYouTubeId, extractDriveFileId } from "./driveUtils.js";

/**
 * Simple deterministic hash (djb2) for non-YouTube / non-Drive URLs.
 */
function shortHash(str) {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash) ^ str.charCodeAt(i);
  }
  return (hash >>> 0).toString(36);
}

/**
 * Generates a canonical key for any video URL or object so playback progress
 * stays consistent across Courses, Concours, Passerelles, and Modals.
 */
export function getVideoKey(videoUrlOrObj) {
  if (!videoUrlOrObj) return "";
  const raw =
    typeof videoUrlOrObj === "string"
      ? videoUrlOrObj.trim()
      : String(
          videoUrlOrObj.video_url ||
            videoUrlOrObj.video ||
            videoUrlOrObj.url ||
            videoUrlOrObj.v ||
            videoUrlOrObj.vid ||
            videoUrlOrObj.video_id ||
            ""
        ).trim();

  if (!raw) return "";

  const ytId = extractYouTubeId(raw);
  if (ytId) return `yt:${ytId}`;

  const driveId = extractDriveFileId(raw);
  if (driveId) return `drive:${driveId}`;

  const normalized = raw.split("#")[0].replace(/\/+$/, "").toLowerCase();
  return `url:${shortHash(normalized)}`;
}

/**
 * Formats seconds into MM:SS or H:MM:SS.
 */
export function formatVideoTime(seconds) {
  const n = Number(seconds);
  if (!Number.isFinite(n) || n < 0) return "0:00";
  const s = Math.floor(n);
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
