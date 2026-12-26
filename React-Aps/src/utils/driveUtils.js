/**
 * Utility functions for Google Drive & Video URLs, thumbnails, embed URLs and preview links.
 */

// Extract Google Drive File or Folder ID from various URL formats
export function extractDriveFileId(urlOrId) {
  if (!urlOrId) return null;
  const str = String(urlOrId).trim();

  // Pattern 1: /d/{FILE_ID}
  const matchD = str.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (matchD) return matchD[1];

  // Pattern 2: /folders/{FOLDER_ID}
  const matchFolder = str.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (matchFolder) return matchFolder[1];

  // Pattern 3: ?id={FILE_ID} or &id={FILE_ID}
  const matchId = str.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (matchId) return matchId[1];

  // Pattern 4: Raw file ID
  if (/^[a-zA-Z0-9_-]{20,}$/.test(str)) {
    return str;
  }

  return null;
}

export function isDriveFolderUrl(url) {
  return typeof url === "string" && url.includes("drive.google.com") && url.includes("/folders/");
}

// Generate direct image thumbnail URLs for <img> tags
export function getDriveImageUrls(driveUrlOrId) {
  if (!driveUrlOrId) return [];

  const fileId = extractDriveFileId(driveUrlOrId);
  if (!fileId) return typeof driveUrlOrId === "string" && driveUrlOrId.startsWith("http") ? [driveUrlOrId] : [];

  return [
    `https://lh3.googleusercontent.com/d/${fileId}=w600`,
    `https://drive.google.com/thumbnail?id=${fileId}&sz=w600`,
    `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`,
    `https://drive.google.com/uc?export=view&id=${fileId}`,
    `https://drive.google.com/uc?id=${fileId}`
  ];
}

// Extract YouTube ID from URL, iframe string, or return raw ID
export function extractYouTubeId(urlOrId) {
  if (!urlOrId) return "";
  let str = "";
  if (typeof urlOrId === "object") {
    str = String(
      urlOrId.youtubeId ||
      urlOrId.youtube_id ||
      urlOrId.video ||
      urlOrId.videoUrl ||
      urlOrId.video_url ||
      urlOrId.replayUrl ||
      urlOrId.replay_url ||
      urlOrId.youtube ||
      urlOrId.y ||
      urlOrId.v ||
      urlOrId.url ||
      urlOrId.u ||
      ""
    ).trim();
  } else {
    str = String(urlOrId).trim();
  }

  if (!str) return "";

  // If already an 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(str)) return str;

  // Extract from iframe src if string is an HTML tag
  const iframeMatch = str.match(/src=["']([^"']+)["']/i);
  if (iframeMatch) str = iframeMatch[1];

  // Match youtube URLs
  const match = str.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([a-zA-Z0-9_-]{11})/i);
  return match ? match[1] : "";
}

// Ordered thumbnail candidates for a session card:
// 1. Custom cover/thumbnail (Google Drive URLs converted to direct lh3/thumbnail links, matching anasskhadir.com)
// 2. YouTube hqdefault thumbnail (automatic fallback)
// 3. Google Drive video file thumbnail (for non-YouTube Drive videos)
export function getSessionThumbnailCandidates(seance, primaryVideo = "") {
  const candidates = [];
  const push = (u) => {
    if (u && typeof u === "string") {
      const clean = u.trim();
      if (clean && !candidates.includes(clean)) candidates.push(clean);
    }
  };

  if (seance && typeof seance === "object") {
    const customThumb =
      seance.cover ||
      seance.thumbnail ||
      seance.thumbnailUrl ||
      seance.thumbnail_url ||
      seance.thumb;
    if (customThumb && typeof customThumb === "string" && customThumb.trim() !== "") {
      const trimmed = customThumb.trim();
      const driveId = extractDriveFileId(trimmed);
      if (driveId && (trimmed.includes("drive.google.com") || /^[a-zA-Z0-9_-]{20,}$/.test(trimmed))) {
        push(`https://lh3.googleusercontent.com/d/${driveId}=w800`);
        push(`https://drive.google.com/thumbnail?id=${driveId}&sz=w800`);
        push(`https://lh3.googleusercontent.com/d/${driveId}=w600`);
        push(`https://drive.google.com/thumbnail?id=${driveId}&sz=w600`);
      } else {
        push(trimmed);
      }
    }
  }

  const ytId =
    extractYouTubeId(primaryVideo) ||
    (seance && typeof seance === "object" ? extractYouTubeId(seance) : "");
  if (ytId) {
    push(`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`);
  }

  const rawVideoUrl =
    (typeof primaryVideo === "string" && primaryVideo.trim()) ||
    (seance && typeof seance === "object"
      ? seance.url || seance.video || seance.videoUrl || seance.video_url || seance.v || seance.y || ""
      : "");
  if (!ytId && rawVideoUrl) {
    const vidDriveId = extractDriveFileId(rawVideoUrl);
    if (vidDriveId) {
      push(`https://lh3.googleusercontent.com/d/${vidDriveId}=w600`);
      push(`https://drive.google.com/thumbnail?id=${vidDriveId}&sz=w600`);
    }
  }

  return candidates;
}

// Generate YouTube or Drive video thumbnail
export function getYoutubeThumbnail(urlOrObject) {
  if (!urlOrObject) return null;
  if (typeof urlOrObject === "object") {
    const candidates = getSessionThumbnailCandidates(urlOrObject);
    return candidates.length > 0 ? candidates[0] : null;
  }

  const ytId = extractYouTubeId(urlOrObject);
  if (ytId) return `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;

  const driveId = extractDriveFileId(urlOrObject);
  if (driveId) return `https://lh3.googleusercontent.com/d/${driveId}=w600`;

  return null;
}

// Generate universal embed preview URL for iframes (PDFs & Videos)
export function getEmbedUrl(url, type = "pdf") {
  if (!url) return "about:blank";
  const str = String(url).trim();

  // 1. YouTube to Embed URL
  const ytId = extractYouTubeId(str);
  if (ytId) {
    return `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1&controls=1&playsinline=1&enablejsapi=1&iv_load_policy=3&disablekb=0&cc_load_policy=0`;
  }

  // 2. Google Drive Folder to Embedded Folder View
  if (isDriveFolderUrl(str)) {
    const folderId = extractDriveFileId(str);
    if (folderId) {
      return `https://drive.google.com/embeddedfolderview?id=${folderId}#list`;
    }
    return str;
  }

  // 3. Google Drive File to Preview URL
  const driveId = extractDriveFileId(str);
  if (driveId) {
    return `https://drive.google.com/file/d/${driveId}/preview`;
  }

  return str;
}

// Alias for getEmbedUrl with Drive fallback
export function getDrivePreviewUrl(urlOrId) {
  return getEmbedUrl(urlOrId, "pdf");
}

// Generate direct download URL
export function getDownloadUrl(url) {
  if (!url) return "";
  const str = String(url).trim();
  if (isDriveFolderUrl(str)) return str;
  const driveId = extractDriveFileId(str);
  return driveId ? `https://drive.google.com/uc?export=download&id=${driveId}` : str;
}

export function getDriveDownloadUrl(urlOrId) {
  return getDownloadUrl(urlOrId);
}
