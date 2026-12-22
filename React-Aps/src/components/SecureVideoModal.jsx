import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  X,
  PlayCircle,
  BookOpen,
  FileText,
  CheckCircle,
  Zap,
  Clock,
  Maximize,
  Minimize,
} from "./Icon.jsx";
import MathVideoPlayer from "./MathVideoPlayer.jsx";
import PdfPreviewModal from "./PdfPreviewModal.jsx";

function SecureVideoModal({ chapter, videoUrl, title, branchId = "", chapterKey = "", initialTimeSeconds = null, onClose }) {
  const modalRef = useRef(null);
  const [isControlsVisible, setIsControlsVisible] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [inlinePdf, setInlinePdf] = useState(null);

  useEffect(() => {
    const syncFs = () => {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      setIsFullscreen(Boolean(fsEl));
    };
    document.addEventListener("fullscreenchange", syncFs);
    document.addEventListener("webkitfullscreenchange", syncFs);
    return () => {
      document.removeEventListener("fullscreenchange", syncFs);
      document.removeEventListener("webkitfullscreenchange", syncFs);
    };
  }, []);

  const toggleModalFullscreen = useCallback(async () => {
    const el = modalRef.current;
    if (!el) return;
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) {
      try {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
      } catch {
        setIsExpanded(false);
      }
      return;
    }
    if (isExpanded) {
      setIsExpanded(false);
      return;
    }
    if (el.requestFullscreen) {
      try {
        await el.requestFullscreen();
        // Safety fallback: if a browser/webview resolves requestFullscreen without entering fullscreen,
        // expand the modal to fill the entire viewport (100vw × 100dvh).
        setTimeout(() => {
          const fsNow = document.fullscreenElement || document.webkitFullscreenElement;
          if (!fsNow) setIsExpanded(true);
        }, 180);
        return;
      } catch {
        // Fallback to in-page maximized mode
      }
    } else if (el.webkitRequestFullscreen) {
      try {
        await el.webkitRequestFullscreen();
        setTimeout(() => {
          const fsNow = document.fullscreenElement || document.webkitFullscreenElement;
          if (!fsNow) setIsExpanded(true);
        }, 180);
        return;
      } catch {
        // Fallback to in-page maximized mode
      }
    }
    setIsExpanded(true);
  }, [isExpanded]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !inlinePdf) {
        if (isExpanded) setIsExpanded(false);
        else onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, inlinePdf, isExpanded]);

  const rawUrl = videoUrl || (chapter && (chapter.video_url || chapter.video || chapter.v || chapter.vid || chapter.video_id)) || "";
  const displayTitle = title || (chapter && (chapter.titre || chapter.t)) || "Séance & Replay Vidéo";
  const hasResources = Boolean(chapter?.pdf || chapter?.exo || chapter?.corr || chapter?.qcm_id);
  const isWide = isFullscreen || isExpanded;
  // Reserve space for modal header (~60px) + optional footer (~54px) so the video controls
  // and fullscreen button NEVER clip on short laptop viewports (e.g. Chrome with bookmarks bar).
  const chromeHeight = hasResources ? 132 : 76;

  return (
    <>
      <div className="video-modal-backdrop" onMouseDown={onClose} style={{ zIndex: 1000 }}>
        <div
          ref={modalRef}
          className={`video-player-modal ${!isControlsVisible ? "controls-hidden" : ""} ${isWide ? "is-wide" : ""}`}
          onMouseDown={(e) => e.stopPropagation()}
          style={
            isWide
              ? {
                  position: isExpanded ? "fixed" : "relative",
                  inset: isExpanded ? 0 : undefined,
                  width: "100vw",
                  height: "100dvh",
                  maxHeight: "100dvh",
                  borderRadius: 0,
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  background: "#000000",
                  zIndex: isExpanded ? 1100 : undefined,
                }
              : {
                  // Mathematically cap width by viewport height so 16:9 player + controls ALWAYS fit!
                  width: `min(96vw, calc((94dvh - ${chromeHeight}px) * 16 / 9), 1040px)`,
                  height: "auto",
                  maxHeight: "94dvh",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 18,
                  overflow: "hidden",
                  background: "var(--surface, #ffffff)",
                  boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.45)",
                }
          }
        >
          {/* Header */}
          <div
            className="document-preview-head"
            style={{
              padding: "14px 20px",
              borderBottom: isWide ? "1px solid rgba(255,255,255,0.12)" : "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: isWide ? "#070d1a" : "var(--surface-2)",
              color: isWide ? "#f8fafc" : "var(--text)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0, flex: 1 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: "linear-gradient(135deg, #ef4444, #dc2626)",
                  display: "grid",
                  placeItems: "center",
                  color: "white",
                  boxShadow: "0 4px 10px rgba(239, 68, 68, 0.3)",
                  flexShrink: 0,
                }}
              >
                <PlayCircle size={20} />
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                {chapter?.n || chapter?.id ? (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                    <span
                      style={{
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        color: "var(--primary)",
                      }}
                    >
                      Chapitre {chapter.n || chapter.id}
                    </span>
                  </div>
                ) : null}
                <h3
                  style={{
                    margin: 0,
                    fontSize: "1.02rem",
                    fontWeight: 700,
                    color: isWide ? "#f8fafc" : "var(--text)",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                  title={displayTitle}
                >
                  {displayTitle}
                </h3>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, marginLeft: 10 }}>
              {chapter?.video_duration && (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    color: "var(--text-muted)",
                    background: "var(--bg-tag, rgba(0,0,0,0.05))",
                    padding: "3px 8px",
                    borderRadius: 6,
                    whiteSpace: "nowrap",
                  }}
                >
                  <Clock size={12} aria-hidden="true" /> {chapter.video_duration}
                </span>
              )}
              <button
                type="button"
                className="video-modal-icon-btn"
                onClick={toggleModalFullscreen}
                aria-label={isWide ? "Réduire la vidéo" : "Agrandir la vidéo"}
                title={isWide ? "Réduire (Échap)" : "Plein écran"}
                style={{
                  position: "static",
                  background: "var(--surface-3, rgba(0,0,0,0.06))",
                  border: "none",
                  cursor: "pointer",
                  padding: 6,
                  borderRadius: 8,
                  display: "grid",
                  placeItems: "center",
                  color: "var(--text)",
                  width: 34,
                  height: 34,
                  flexShrink: 0,
                }}
              >
                {isWide ? <Minimize size={17} /> : <Maximize size={17} />}
              </button>
              <button
                type="button"
                className="video-modal-icon-btn"
                onClick={onClose}
                aria-label="Fermer"
                style={{
                  position: "static",
                  background: "var(--surface-3, rgba(0,0,0,0.06))",
                  border: "none",
                  cursor: "pointer",
                  padding: 6,
                  borderRadius: 8,
                  display: "grid",
                  placeItems: "center",
                  color: "var(--text)",
                  width: 34,
                  height: 34,
                  flexShrink: 0,
                }}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Video Player Container */}
          <div style={{ flex: isWide ? "1 1 auto" : "0 0 auto", minHeight: 0, width: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#000000" }}>
            <MathVideoPlayer
              videoUrl={rawUrl}
              title={displayTitle}
              chapterKey={chapterKey || chapter?.id || ""}
              branchId={branchId || chapter?.branchId || ""}
              initialTimeSeconds={initialTimeSeconds}
              autoPlay={true}
              onControlsVisibilityChange={setIsControlsVisible}
              fillParent={isWide}
            />
          </div>

          {/* Modal Footer / Quick Resource Actions (only rendered when resources exist) */}
          {hasResources && (
            <div className="video-modal-footer">
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                {chapter?.pdf && (
                  <button
                    type="button"
                    onClick={() =>
                      setInlinePdf({
                        url: chapter.pdf,
                        title: `Cours PDF — ${displayTitle}`,
                        docType: "cours",
                      })
                    }
                    className="btn btn-secondary btn-sm"
                    style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
                  >
                    <BookOpen size={14} /> Cours PDF
                  </button>
                )}
                {chapter?.exo && (
                  <button
                    type="button"
                    onClick={() =>
                      setInlinePdf({
                        url: chapter.exo,
                        title: `Exercices — ${displayTitle}`,
                        docType: "exo",
                      })
                    }
                    className="btn btn-secondary btn-sm"
                    style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
                  >
                    <FileText size={14} /> Exercices PDF
                  </button>
                )}
                {chapter?.corr && (
                  <button
                    type="button"
                    onClick={() =>
                      setInlinePdf({
                        url: chapter.corr,
                        title: `Correction — ${displayTitle}`,
                        docType: "corr",
                      })
                    }
                    className="btn btn-primary btn-sm"
                    style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
                  >
                    <CheckCircle size={14} /> Correction PDF
                  </button>
                )}
              </div>

              {chapter?.qcm_id ? (
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Link
                    to={`/exam/${chapter.qcm_id}`}
                    className="btn btn-primary btn-sm"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      background: "linear-gradient(135deg, #132a4f, #1d4ed8)",
                      color: "white",
                      border: "none",
                    }}
                  >
                    <Zap size={14} /> S'entraîner sur ce QCM
                  </Link>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>

      {inlinePdf && (
        <PdfPreviewModal
          url={inlinePdf.url}
          title={inlinePdf.title}
          docType={inlinePdf.docType}
          allowDownload={inlinePdf.allowDownload}
          onClose={() => setInlinePdf(null)}
        />
      )}
    </>
  );
}

export default SecureVideoModal;
