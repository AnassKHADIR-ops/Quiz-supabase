import React, { useState, useEffect, useRef, useCallback, useContext } from "react";
import { extractYouTubeId, extractDriveFileId } from "../utils/driveUtils.js";
import { getVideoKey } from "../utils/videoKey.js";
import {
  fetchAllVideoProgress,
  getCachedVideoProgress,
  saveVideoProgress,
} from "../services/videoProgressService.js";
import { AuthContext } from "../context/AuthContext.jsx";
import { useVideoSecurity } from "../hooks/useVideoSecurity.js";
import {
  Play,
  Pause,
  PlayCircle,
  Volume2,
  VolumeX,
  Volume1,
  Maximize,
  Minimize,
  RotateCcw,
  RotateCw,
  ShieldCheck,
  Loader2,
  Lock
} from "./Icon.jsx";

/**
 * Format seconds to MM:SS or HH:MM:SS
 */
function formatTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return "00:00";
  const s = Math.floor(seconds);
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;

  if (hrs > 0) {
    return `${hrs}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

// Load YouTube IFrame API once globally
let ytApiPromise = null;
function loadYouTubeIframeApi() {
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (!ytApiPromise) {
    ytApiPromise = new Promise((resolve) => {
      const existingScript = document.getElementById("yt-iframe-api-script");
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.id = "yt-iframe-api-script";
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScript = document.getElementsByTagName("script")[0];
        firstScript.parentNode.insertBefore(tag, firstScript);
      }

      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevCallback === "function") prevCallback();
        resolve(window.YT);
      };

      // Fallback check in case script was already loading
      const interval = setInterval(() => {
        if (window.YT && window.YT.Player) {
          clearInterval(interval);
          resolve(window.YT);
        }
      }, 100);
    });
  }
  return ytApiPromise;
}

/**
 * MathVideoPlayer
 * High-performance, distraction-free video player in 100% original video form.
 * Completely un-zoomed, uncropped mathematical chalkboard view with custom React controls.
 */
export default function MathVideoPlayer({
  videoUrl,
  title = "Séance Vidéo",
  chapterKey = "",
  branchId = "",
  initialTimeSeconds = null,
  onEnded,
  className = "",
  autoPlay = true,
  onControlsVisibilityChange,
  fillParent = false,
}) {
  const authCtx = useContext(AuthContext);
  const userId = authCtx?.user?.id || null;
  const containerRef = useRef(null);
  const ytPlayerContainerRef = useRef(null);
  const playerRef = useRef(null);
  const timeUpdateTimerRef = useRef(null);
  const progressSaveTimerRef = useRef(null);
  const hasRestoredPosRef = useRef(false);
  const lastSavedPosRef = useRef(-1);
  const latestStateRef = useRef({ currentTime: 0, duration: 0, isEnded: false });
  const controlsTimeoutRef = useRef(null);
  const clickTimeoutRef = useRef(null);
  const lastTouchTimeRef = useRef(0);
  const singleTouchTimerRef = useRef(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedPercent, setBufferedPercent] = useState(0);
  const [volume, setVolume] = useState(100);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPseudoFullscreen, setIsPseudoFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [splashAction, setSplashAction] = useState(null); // 'play' | 'pause' | 'seek-forward' | 'seek-backward'
  const [seekSplash, setSeekSplash] = useState(null); // 'left' | 'right' | null
  const [driveLoaded, setDriveLoaded] = useState(false);

  const rawUrl = (typeof videoUrl === "string" ? videoUrl : "")?.trim();
  const ytId = extractYouTubeId(rawUrl);
  const driveId = !ytId ? extractDriveFileId(rawUrl) : null;
  const isDirectVideo = !ytId && !driveId && rawUrl.match(/\.(mp4|webm|ogg)$/i);
  const videoKey = getVideoKey(rawUrl);

  // Keep latest playback position accessible to flush callbacks without re-binding listeners
  useEffect(() => {
    latestStateRef.current = { currentTime, duration, isEnded };
  }, [currentTime, duration, isEnded]);

  // Persist current playback position (silent, throttled unless forced)
  const persistPlayback = useCallback(
    ({ posOverride, durOverride, isCompleted = false, force = false, forceReset = false, keepalive = false } = {}) => {
      if (!userId || !videoKey || !ytId) return;
      let pos = posOverride ?? latestStateRef.current.currentTime;
      let dur = durOverride ?? latestStateRef.current.duration;
      if (playerRef.current && posOverride === undefined) {
        try {
          if (typeof playerRef.current.getCurrentTime === "function") {
            const p = playerRef.current.getCurrentTime();
            if (Number.isFinite(p) && p >= 0) pos = p;
          }
          if (typeof playerRef.current.getDuration === "function") {
            const d = playerRef.current.getDuration();
            if (Number.isFinite(d) && d > 0) dur = d;
          }
        } catch {
          // ignore
        }
      }
      if (!force && !forceReset && !isCompleted) {
        if (dur <= 0 || pos < 2) return;
        if (Math.abs(pos - lastSavedPosRef.current) < 2) return;
      }
      lastSavedPosRef.current = forceReset ? 0 : pos;
      saveVideoProgress({
        userId,
        videoUrl: rawUrl,
        videoKey,
        videoTitle: title,
        chapterKey,
        branchId,
        positionSeconds: pos,
        durationSeconds: dur,
        isCompleted,
        forceReset,
        keepalive,
      });
    },
    [userId, videoKey, ytId, rawUrl, title, chapterKey, branchId]
  );

  // Warm the user's video progress cache when the player mounts
  useEffect(() => {
    if (!userId) return;
    fetchAllVideoProgress(userId);
  }, [userId]);

  // Flush on tab hidden / pagehide / beforeunload
  useEffect(() => {
    if (!userId || !videoKey || !ytId) return;
    const handleHidden = () => {
      if (document.visibilityState === "hidden") {
        persistPlayback({ force: true, keepalive: true });
      }
    };
    const handleUnload = () => {
      persistPlayback({ force: true, keepalive: true });
    };
    document.addEventListener("visibilitychange", handleHidden);
    window.addEventListener("pagehide", handleUnload);
    window.addEventListener("beforeunload", handleUnload);
    return () => {
      document.removeEventListener("visibilitychange", handleHidden);
      window.removeEventListener("pagehide", handleUnload);
      window.removeEventListener("beforeunload", handleUnload);
    };
  }, [userId, videoKey, ytId, persistPlayback]);

  // Trigger brief center icon splash feedback
  const triggerSplash = (type) => {
    setSplashAction(type);
    setTimeout(() => {
      setSplashAction((prev) => (prev === type ? null : prev));
    }, 550);
  };

  // Activity handler for auto-hiding controls
  const handleUserActivity = useCallback(() => {
    setShowControls(true);
    onControlsVisibilityChange?.(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
        setShowSpeedMenu(false);
        onControlsVisibilityChange?.(false);
      }, 2800);
    }
  }, [isPlaying, onControlsVisibilityChange]);

  // Fullscreen change listener (cross-browser incl. Safari/Chrome webkit prefix)
  useEffect(() => {
    const onFsChange = () => {
      const active = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      setIsFullscreen(active);
      if (active) setIsPseudoFullscreen(false);
    };
    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("webkitfullscreenchange", onFsChange);
    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);
      document.removeEventListener("webkitfullscreenchange", onFsChange);
    };
  }, []);

  // Time tracker loop when playing
  const startTimeTracking = useCallback(() => {
    if (timeUpdateTimerRef.current) clearInterval(timeUpdateTimerRef.current);
    timeUpdateTimerRef.current = setInterval(() => {
      if (playerRef.current && typeof playerRef.current.getCurrentTime === "function") {
        try {
          const curr = playerRef.current.getCurrentTime() || 0;
          const dur = playerRef.current.getDuration() || 0;
          const loaded = playerRef.current.getVideoLoadedFraction() || 0;
          setCurrentTime(curr);
          if (dur > 0) setDuration(dur);
          setBufferedPercent(loaded * 100);
        } catch {
          // ignore any player state transition errors
        }
      }
    }, 300);
  }, []);

  const stopTimeTracking = useCallback(() => {
    if (timeUpdateTimerRef.current) {
      clearInterval(timeUpdateTimerRef.current);
      timeUpdateTimerRef.current = null;
    }
  }, []);

  // Initialize YouTube Player
  useEffect(() => {
    if (!ytId) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setHasError(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    hasRestoredPosRef.current = false;
    lastSavedPosRef.current = -1;

    let isMounted = true;
    let createdPlayer = null;

    loadYouTubeIframeApi()
      .then((YT) => {
        if (!isMounted || !ytPlayerContainerRef.current) return;

        // Clean up previous instance
        if (playerRef.current && typeof playerRef.current.destroy === "function") {
          try {
            playerRef.current.destroy();
          } catch {
            // ignore
          }
          playerRef.current = null;
        }

        // Create new div for YT.Player replacement
        const placeholderDiv = document.createElement("div");
        placeholderDiv.style.width = "100%";
        placeholderDiv.style.height = "100%";
        ytPlayerContainerRef.current.innerHTML = "";
        ytPlayerContainerRef.current.appendChild(placeholderDiv);

        createdPlayer = new YT.Player(placeholderDiv, {
          width: "100%",
          height: "100%",
          videoId: ytId,
          playerVars: {
            autoplay: autoPlay ? 1 : 0,
            controls: 0, // Disable YouTube native bottom bar, watermark & recommendations
            modestbranding: 1,
            rel: 0,
            iv_load_policy: 3, // Disable annotations
            cc_load_policy: 0, // Force subtitles / captions OFF
            disablekb: 1, // Disable YouTube internal keyboard handlers
            fs: 0, // Disable YouTube native fullscreen button
            playsinline: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (!isMounted) return;
              playerRef.current = event.target;
              const dur = event.target.getDuration();
              if (dur) setDuration(dur);

              // Silent automatic jump: explicit deep-link timestamp takes priority over saved resume position
              if (!hasRestoredPosRef.current) {
                const explicitPos = Number(initialTimeSeconds);
                if (Number.isFinite(explicitPos) && explicitPos > 0 && (!dur || explicitPos < dur - 3)) {
                  hasRestoredPosRef.current = true;
                  try {
                    event.target.seekTo(explicitPos, true);
                    setCurrentTime(explicitPos);
                    lastSavedPosRef.current = explicitPos;
                  } catch {
                    // ignore
                  }
                } else if (userId && videoKey) {
                  const saved = getCachedVideoProgress(userId, videoKey);
                  const savedPos = Number(saved?.position_seconds) || 0;
                  const savedDone = Boolean(saved?.is_completed);
                  if (!savedDone && savedPos > 5 && (!dur || savedPos < dur - 5)) {
                    hasRestoredPosRef.current = true;
                    try {
                      event.target.seekTo(savedPos, true);
                      setCurrentTime(savedPos);
                      lastSavedPosRef.current = savedPos;
                    } catch {
                      // ignore
                    }
                  }
                }
              }

              // Explicitly disable subtitles / captions track
              try {
                if (typeof event.target.unloadModule === "function") {
                  event.target.unloadModule("captions");
                  event.target.unloadModule("cc");
                }
                if (typeof event.target.setOption === "function") {
                  event.target.setOption("captions", "track", {});
                  event.target.setOption("cc", "track", {});
                  event.target.setOption("captions", "reload", false);
                }
              } catch {
                // ignore
              }

              if (autoPlay) {
                try {
                  event.target.playVideo();
                } catch {
                  setIsLoading(false);
                }
                // Safety fallback timeout: if browser policy blocks autoplay, dismiss loader within 2.2s
                setTimeout(() => {
                  if (isMounted) setIsLoading(false);
                }, 2200);
              } else {
                setIsLoading(false);
              }
            },
            onStateChange: (event) => {
              if (!isMounted) return;
              const state = event.data;
              if (state === YT.PlayerState.PLAYING) {
                // Ensure captions stay off once playback starts
                try {
                  if (typeof event.target.unloadModule === "function") {
                    event.target.unloadModule("captions");
                    event.target.unloadModule("cc");
                  }
                  if (typeof event.target.setOption === "function") {
                    event.target.setOption("captions", "track", {});
                    event.target.setOption("cc", "track", {});
                  }
                } catch {}
                setIsPlaying(true);
                setIsBuffering(false);
                setIsLoading(false);
                setIsEnded(false);
                startTimeTracking();
                if (progressSaveTimerRef.current) clearInterval(progressSaveTimerRef.current);
                progressSaveTimerRef.current = setInterval(() => {
                  persistPlayback();
                }, 5000);
              } else if (state === YT.PlayerState.PAUSED) {
                setIsPlaying(false);
                setIsBuffering(false);
                setIsLoading(false);
                stopTimeTracking();
                if (progressSaveTimerRef.current) {
                  clearInterval(progressSaveTimerRef.current);
                  progressSaveTimerRef.current = null;
                }
                persistPlayback({ force: true });
              } else if (state === YT.PlayerState.BUFFERING) {
                setIsBuffering(true);
              } else if (state === YT.PlayerState.ENDED) {
                setIsPlaying(false);
                setIsBuffering(false);
                setIsEnded(true);
                stopTimeTracking();
                if (progressSaveTimerRef.current) {
                  clearInterval(progressSaveTimerRef.current);
                  progressSaveTimerRef.current = null;
                }
                persistPlayback({ isCompleted: true, force: true });
                if (onEnded) onEnded();
              }
            },
            onError: () => {
              if (!isMounted) return;
              setIsLoading(false);
              setHasError(true);
            },
          },
        });

        playerRef.current = createdPlayer;
      })
      .catch(() => {
        if (isMounted) {
          setIsLoading(false);
          setHasError(true);
        }
      });

    return () => {
      isMounted = false;
      persistPlayback({ force: true, keepalive: true });
      stopTimeTracking();
      if (progressSaveTimerRef.current) {
        clearInterval(progressSaveTimerRef.current);
        progressSaveTimerRef.current = null;
      }
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
      if (singleTouchTimerRef.current) clearTimeout(singleTouchTimerRef.current);
      if (playerRef.current && typeof playerRef.current.destroy === "function") {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore
        }
        playerRef.current = null;
      }
    };
  }, [ytId, autoPlay, onEnded, startTimeTracking, stopTimeTracking, userId, videoKey, persistPlayback, initialTimeSeconds]);

  const pausePlayback = useCallback(() => {
    if (playerRef.current && typeof playerRef.current.pauseVideo === "function") {
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    }
  }, []);

  const { isDevToolsOpen, dismissDevTools } = useVideoSecurity({ onDevToolsOpen: pausePlayback });

  // Playback Control Actions
  const togglePlay = useCallback(() => {
    if (!playerRef.current) return;
    try {
      let state = null;
      if (typeof playerRef.current.getPlayerState === "function") {
        state = playerRef.current.getPlayerState();
      }

      // YouTube player states: 1 = PLAYING, 3 = BUFFERING
      const isCurrentlyPlaying = state === 1 || state === 3 || (state === null && isPlaying);

      if (isCurrentlyPlaying) {
        if (typeof playerRef.current.pauseVideo === "function") {
          playerRef.current.pauseVideo();
        }
        setIsPlaying(false);
        triggerSplash("pause");
      } else {
        if (typeof playerRef.current.playVideo === "function") {
          playerRef.current.playVideo();
        }
        setIsPlaying(true);
        setIsEnded(false);
        triggerSplash("play");
      }
    } catch (err) {
      console.warn("togglePlay error:", err);
    }
  }, [isPlaying]);

  const handleSeek = (e) => {
    if (!playerRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.clientX ?? (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
    const pos = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const targetTime = pos * duration;
    playerRef.current.seekTo(targetTime, true);
    setCurrentTime(targetTime);
    setIsEnded(false);
    persistPlayback({ posOverride: targetTime, durOverride: duration, force: true });
  };

  const handleTouchSeek = (e) => {
    if (!playerRef.current || !duration) return;
    const touch = e.touches[0];
    if (!touch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = Math.max(0, Math.min(1, (touch.clientX - rect.left) / rect.width));
    const targetTime = pos * duration;
    playerRef.current.seekTo(targetTime, true);
    setCurrentTime(targetTime);
    setIsEnded(false);
    persistPlayback({ posOverride: targetTime, durOverride: duration, force: true });
  };

  const seekRelative = useCallback((delta) => {
    if (!playerRef.current) return;
    const newTime = Math.max(0, Math.min(duration || 0, currentTime + delta));
    playerRef.current.seekTo(newTime, true);
    setCurrentTime(newTime);
    setIsEnded(false);
    persistPlayback({ posOverride: newTime, durOverride: duration, force: true });
    setSeekSplash(delta > 0 ? "right" : "left");
    setTimeout(() => {
      setSeekSplash(null);
    }, 650);
  }, [currentTime, duration, persistPlayback]);

  const toggleMute = useCallback(() => {
    if (!playerRef.current) return;
    if (isMuted) {
      playerRef.current.unMute();
      playerRef.current.setVolume(volume || 100);
      setIsMuted(false);
    } else {
      playerRef.current.mute();
      setIsMuted(true);
    }
  }, [isMuted, volume]);

  const handleVolumeChange = (e) => {
    const val = Number(e.target.value);
    setVolume(val);
    if (!playerRef.current) return;
    playerRef.current.setVolume(val);
    if (val === 0) {
      playerRef.current.mute();
      setIsMuted(true);
    } else if (isMuted) {
      playerRef.current.unMute();
      setIsMuted(false);
    }
  };

  const changeSpeed = (rate) => {
    setPlaybackRate(rate);
    setShowSpeedMenu(false);
    if (playerRef.current && typeof playerRef.current.setPlaybackRate === "function") {
      playerRef.current.setPlaybackRate(rate);
    }
  };

  const toggleFullscreen = useCallback(async () => {
    if (!containerRef.current) return;
    const activeFs = document.fullscreenElement || document.webkitFullscreenElement;
    try {
      if (activeFs) {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          await document.webkitExitFullscreen();
        }
        setIsPseudoFullscreen(false);
        if (window.screen?.orientation?.unlock) {
          try { window.screen.orientation.unlock(); } catch {}
        }
        return;
      }
      if (isPseudoFullscreen) {
        setIsPseudoFullscreen(false);
        return;
      }
      if (containerRef.current.requestFullscreen) {
        await containerRef.current.requestFullscreen();
      } else if (containerRef.current.webkitRequestFullscreen) {
        await containerRef.current.webkitRequestFullscreen();
      } else {
        setIsPseudoFullscreen(true);
      }
      if (window.screen?.orientation?.lock) {
        try {
          await window.screen.orientation.lock("landscape");
        } catch {
          // Orientation lock unsupported or blocked - normal behavior
        }
      }
    } catch {
      // Fallback if Chrome/iframe policy blocks native Fullscreen API
      setIsPseudoFullscreen((prev) => !prev);
    }
  }, [isPseudoFullscreen]);

  // Keyboard Navigation & Shortcuts (Space, k, Arrows, m, f)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || document.activeElement?.isContentEditable) {
        return;
      }

      if (e.code === "Space" || e.key === "k" || e.key === "K") {
        e.preventDefault();
        togglePlay();
      } else if (e.key === "ArrowLeft" || e.key === "j" || e.key === "J") {
        e.preventDefault();
        seekRelative(-10);
      } else if (e.key === "ArrowRight" || e.key === "l" || e.key === "L") {
        e.preventDefault();
        seekRelative(10);
      } else if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        toggleMute();
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFullscreen();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [togglePlay, seekRelative, toggleMute, toggleFullscreen]);

  // Canvas Click & Touch Handlers
  const handleCanvasClick = (e) => {
    e.stopPropagation();
    handleUserActivity();

    if (clickTimeoutRef.current) {
      // Double click: seek relative
      clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = null;
      const rect = e.currentTarget.getBoundingClientRect();
      const isRight = e.clientX - rect.left > rect.width / 2;
      seekRelative(isRight ? 10 : -10);
      return;
    }

    clickTimeoutRef.current = setTimeout(() => {
      clickTimeoutRef.current = null;
      togglePlay();
    }, 220);
  };

  const handleTouchStart = (e) => {
    const now = Date.now();
    const touch = e.touches[0];
    if (!touch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const width = rect.width;

    if (now - lastTouchTimeRef.current < 320) {
      // Double-tap detected on mobile
      if (singleTouchTimerRef.current) {
        clearTimeout(singleTouchTimerRef.current);
        singleTouchTimerRef.current = null;
      }
      lastTouchTimeRef.current = 0;
      if (x < width * 0.42) {
        seekRelative(-10);
      } else if (x > width * 0.58) {
        seekRelative(10);
      } else {
        togglePlay();
      }
    } else {
      lastTouchTimeRef.current = now;
      singleTouchTimerRef.current = setTimeout(() => {
        singleTouchTimerRef.current = null;
        if (showControls) {
          togglePlay();
        } else {
          handleUserActivity();
        }
      }, 260);
    }
  };

  // Fallback for Invalid Video URL
  if (!rawUrl || (!ytId && !driveId && !isDirectVideo) || hasError) {
    return (
      <div
        className={`math-video-container math-video-fallback ${className}`}
        style={{
          position: "relative",
          width: "100%",
          paddingTop: "56.25%",
          background: "#0a0f1d",
          borderRadius: 14,
          overflow: "hidden",
          border: "1px solid rgba(255, 255, 255, 0.08)",
        }}
        role="region"
        aria-label={`Lecteur vidéo indisponible - ${title}`}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "#94a3b8",
            padding: 24,
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: "rgba(239, 68, 68, 0.12)",
              display: "grid",
              placeItems: "center",
              marginBottom: 12,
              color: "#ef4444",
            }}
          >
            <PlayCircle size={32} />
          </div>
          <h4 style={{ color: "#f8fafc", margin: "0 0 6px 0", fontSize: "1.05rem", fontWeight: 600 }}>
            {hasError ? "Erreur de chargement" : "Vidéo en cours de préparation"}
          </h4>
          <p style={{ margin: 0, fontSize: "0.88rem", maxWidth: 420, color: "#94a3b8", lineHeight: 1.5 }}>
            {hasError
              ? "Impossible de charger la vidéo demandée. Veuillez vérifier votre connexion ou réessayer."
              : "La vidéo d'explication de ce chapitre sera disponible très prochainement sur votre espace membre."}
          </p>
        </div>
      </div>
    );
  }

  // Google Drive Embed Player
  if (driveId) {
    const drivePreviewUrl = `https://drive.google.com/file/d/${driveId}/preview`;

    return (
      <div
        className={`math-video-container math-video-drive ${className}`}
        onContextMenu={(e) => e.preventDefault()}
        style={{
          position: "relative",
          width: "100%",
          paddingTop: "56.25%",
          background: "#000000",
          borderRadius: 14,
          overflow: "hidden",
          boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.6)",
        }}
      >
        {/* Spinner during initial load */}
        {!driveLoaded && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#050811",
              color: "#ffffff",
              zIndex: 3,
              pointerEvents: "none",
            }}
          >
            <Loader2
              size={36}
              style={{
                animation: "spin 1s linear infinite",
                color: "var(--primary, #3b82f6)",
              }}
            />
          </div>
        )}

        <iframe
          className="math-video-drive-iframe"
          title={title}
          src={drivePreviewUrl}
          onLoad={() => setDriveLoaded(true)}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            border: 0,
            pointerEvents: "auto",
            zIndex: 2,
          }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
          allowFullScreen
          referrerPolicy="no-referrer"
          loading="eager"
        />
      </div>
    );
  }

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  const isExpandedFs = isFullscreen || isPseudoFullscreen || fillParent;

  return (
    <div
      ref={containerRef}
      className={`math-video-container ${className}`}
      onMouseMove={handleUserActivity}
      onClick={handleUserActivity}
      onContextMenu={(e) => e.preventDefault()}
      style={{
        position: isPseudoFullscreen ? "fixed" : "relative",
        inset: isPseudoFullscreen ? 0 : undefined,
        zIndex: isPseudoFullscreen ? 9999 : undefined,
        width: isPseudoFullscreen ? "100vw" : "100%",
        paddingTop: isExpandedFs ? "0" : "56.25%", // 16:9 Aspect Ratio
        height: isPseudoFullscreen
          ? "100dvh"
          : isFullscreen
          ? "100vh"
          : fillParent
          ? "100%"
          : "auto",
        background: "#000000",
        borderRadius: isExpandedFs ? 0 : 14,
        overflow: "hidden",
        boxShadow: isExpandedFs ? "none" : "0 20px 40px -15px rgba(0, 0, 0, 0.6)",
        userSelect: "none",
        cursor: showControls ? "default" : "none",
      }}
      role="region"
      aria-label={title}
    >
      {/* 🔒 SÉCURITÉ : BLOCAGE D'INSPECTION (DEVTOOLS) */}
      {isDevToolsOpen && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 100,
            background: "rgba(6, 10, 24, 0.97)",
            backdropFilter: "blur(14px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            textAlign: "center",
            color: "#ffffff",
            userSelect: "none",
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: "rgba(239, 68, 68, 0.18)",
              color: "#ef4444",
              display: "grid",
              placeItems: "center",
              marginBottom: 16,
              border: "1px solid rgba(239, 68, 68, 0.35)",
            }}
          >
            <Lock size={26} />
          </div>
          <h3 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: 8 }}>
            Mode d'inspection non autorisé
          </h3>
          <p style={{ color: "#94a3b8", fontSize: "0.88rem", maxWidth: 440, lineHeight: 1.5, margin: 0 }}>
            Les outils de développement et d'inspection sont désactivés sur cet espace de cours privé. Veuillez fermer la console ou le panneau d'inspection pour reprendre la lecture de votre séance.
          </p>
          <button
            type="button"
            onClick={dismissDevTools}
            style={{
              marginTop: 18,
              background: "rgba(255, 255, 255, 0.12)",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              color: "#ffffff",
              padding: "8px 18px",
              borderRadius: 8,
              fontSize: "0.85rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "background 0.2s ease",
            }}
          >
            Continuer la lecture (Je n'utilise pas l'inspecteur)
          </button>
        </div>
      )}

      {/* 🛡️ 100% ORIGINAL FORM VIDEO CONTAINER (Zero Zoom, Full Blackboard View) */}
      <div
        className="math-video-crop-wrapper"
        style={{
          position: "absolute",
          inset: 0,
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <div
          ref={ytPlayerContainerRef}
          className="math-video-yt-frame"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* 🛡️ FULL-CANVAS CLICK & TOUCH INTERCEPTOR */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 4,
          cursor: "pointer",
          touchAction: "manipulation",
        }}
        onClick={handleCanvasClick}
        onTouchStart={handleTouchStart}
      />

      {/* Loading & Buffering Spinner */}
      {(isLoading || isBuffering) && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: isLoading ? "#070b19" : "rgba(0,0,0,0.35)",
            color: "#ffffff",
            gap: 12,
            zIndex: 12,
            pointerEvents: "none",
            transition: "opacity 0.3s ease",
          }}
        >
          <Loader2
            size={40}
            style={{
              animation: "spin 1s linear infinite",
              color: "var(--primary, #4361ee)",
            }}
          />
        </div>
      )}

      {/* Center Play Button on Pause */}
      {!isPlaying && !isLoading && !isBuffering && !isEnded && (
        <button
          type="button"
          aria-label="Reprendre la lecture"
          onClick={(e) => {
            e.stopPropagation();
            togglePlay();
          }}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 7,
            width: 72,
            height: 72,
            borderRadius: "50%",
            background: "rgba(67, 97, 238, 0.92)",
            border: "2px solid rgba(255, 255, 255, 0.3)",
            boxShadow: "0 8px 32px rgba(67, 97, 238, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.15)",
            display: "grid",
            placeItems: "center",
            color: "#ffffff",
            cursor: "pointer",
            pointerEvents: "auto",
            transition: "transform 0.18s ease, background 0.18s ease, box-shadow 0.18s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translate(-50%, -50%) scale(1.1)";
            e.currentTarget.style.background = "#4361ee";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translate(-50%, -50%) scale(1)";
            e.currentTarget.style.background = "rgba(67, 97, 238, 0.92)";
          }}
        >
          <Play size={34} style={{ marginLeft: 4, filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))" }} />
        </button>
      )}

      {/* Splash Center Action Feedback (Play / Pause) */}
      {splashAction && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%) scale(1)",
            zIndex: 7,
            width: 68,
            height: 68,
            borderRadius: "50%",
            background: "rgba(15, 23, 42, 0.75)",
            backdropFilter: "blur(6px)",
            display: "grid",
            placeItems: "center",
            color: "#ffffff",
            pointerEvents: "none",
            animation: "mathVideoSplash 0.5s ease forwards",
            boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
          }}
        >
          {splashAction === "play" && <Play size={32} style={{ marginLeft: 3 }} />}
          {splashAction === "pause" && <Pause size={32} />}
        </div>
      )}

      {/* Directional Ripple Indicators for 10s Seek */}
      {seekSplash === "left" && (
        <div className="math-video-ripple-indicator left">
          <RotateCcw size={20} />
          <span>-10s</span>
        </div>
      )}
      {seekSplash === "right" && (
        <div className="math-video-ripple-indicator right">
          <span>+10s</span>
          <RotateCw size={20} />
        </div>
      )}

      {/* 🛡️ PERMANENT SOLID TOP SHIELD (Physically blocks YouTube native title, channel avatar & name 100% of the time) */}
      <div
        className="math-video-top-shield"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 56,
          background: "#070b19",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          zIndex: 8,
          pointerEvents: "none",
        }}
      />

      {/* 🛡️ TOP BRANDED HEADER (Shields Top & Shows Clean Lesson Title) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 56,
          padding: "0 16px",
          background: "#070b19",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pointerEvents: showControls ? "auto" : "none",
          opacity: showControls ? 1 : 0.88,
          transition: "opacity 0.25s ease",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, overflow: "hidden", maxWidth: "92%" }}>
          <span
            style={{
              color: "#f8fafc",
              fontSize: "0.9rem",
              fontWeight: 600,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
            title={title}
          >
            {title || "Séance de Mathématiques"}
          </span>
        </div>
      </div>

      {/* End of Lesson Completion Overlay */}
      {isEnded && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(7, 11, 25, 0.95)",
            backdropFilter: "blur(6px)",
            zIndex: 11,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            color: "#ffffff",
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              background: "rgba(34, 197, 94, 0.2)",
              border: "2px solid #22c55e",
              display: "grid",
              placeItems: "center",
              color: "#22c55e",
            }}
          >
            <ShieldCheck size={36} />
          </div>
          <div style={{ textAlign: "center" }}>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, margin: 0, color: "#f8fafc" }}>
              Séance terminée !
            </h3>
            <p style={{ fontSize: "0.85rem", color: "#94a3b8", marginTop: 4 }}>
              Félicitations pour avoir suivi cette séance de mathématiques.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (playerRef.current) {
                playerRef.current.seekTo(0, true);
                playerRef.current.playVideo();
                setCurrentTime(0);
                setIsEnded(false);
                setIsPlaying(true);
                persistPlayback({ posOverride: 0, durOverride: duration, forceReset: true });
              }
            }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 20px",
              borderRadius: 8,
              background: "#4361ee",
              color: "#ffffff",
              fontWeight: 600,
              fontSize: "0.9rem",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 4px 15px rgba(67, 97, 238, 0.4)",
            }}
          >
            <RotateCcw size={18} /> Revoir la vidéo
          </button>
        </div>
      )}

      {/* 🎛️ CUSTOM REACT CONTROLS BAR (100% Custom UI, Zero YouTube Elements) */}
      <div
        className="math-video-controls-bar"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "20px 16px 12px",
          background: "linear-gradient(to top, rgba(5, 8, 17, 0.96) 0%, rgba(5, 8, 17, 0.85) 65%, transparent 100%)",
          zIndex: 8,
          display: "flex",
          flexDirection: "column",
          gap: 6,
          pointerEvents: showControls ? "auto" : "none",
          opacity: showControls ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Timeline Scrubber / Progress Bar */}
        <div
          onClick={handleSeek}
          onTouchStart={handleTouchSeek}
          onTouchMove={handleTouchSeek}
          style={{
            position: "relative",
            width: "100%",
            padding: "8px 0", // Generous touch target for fingers
            cursor: "pointer",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 6,
              background: "rgba(255, 255, 255, 0.2)",
              borderRadius: 99,
              transition: "height 0.15s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.height = "8px")}
            onMouseLeave={(e) => (e.currentTarget.style.height = "6px")}
          >
            {/* Buffered Progress */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                bottom: 0,
                width: `${bufferedPercent}%`,
                background: "rgba(255, 255, 255, 0.35)",
                borderRadius: 99,
                pointerEvents: "none",
              }}
            />
            {/* Played Progress */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                bottom: 0,
                width: `${progressPercent}%`,
                background: "linear-gradient(90deg, #4361ee, #60a5fa)",
                borderRadius: 99,
                pointerEvents: "none",
              }}
            />
            {/* Scrubber Handle */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: `${progressPercent}%`,
                transform: "translate(-50%, -50%)",
                width: 13,
                height: 13,
                borderRadius: "50%",
                background: "#ffffff",
                boxShadow: "0 0 8px rgba(0,0,0,0.5)",
                pointerEvents: "none",
              }}
            />
          </div>
        </div>

        {/* Buttons & Indicators */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "#ffffff",
            fontSize: "0.85rem",
          }}
        >
          {/* Left Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "nowrap" }}>
            {/* Play/Pause Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
              aria-label={isPlaying ? "Mettre en pause" : "Lancer la lecture"}
              style={{
                background: "transparent",
                border: "none",
                color: "#ffffff",
                cursor: "pointer",
                padding: 4,
                display: "grid",
                placeItems: "center",
                borderRadius: 6,
                flexShrink: 0,
              }}
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} style={{ marginLeft: 2 }} />}
            </button>

            {/* Rewind 10s */}
            <button
              type="button"
              className="math-video-seek-btn"
              onClick={() => seekRelative(-10)}
              title="Reculer de 10s"
              style={{
                background: "transparent",
                border: "none",
                color: "#cbd5e1",
                cursor: "pointer",
                padding: "4px 6px",
                display: "flex",
                alignItems: "center",
                gap: 2,
                fontSize: "0.75rem",
                fontWeight: 600,
                flexShrink: 0,
              }}
            >
              <RotateCcw size={16} /> 10s
            </button>

            {/* Forward 10s */}
            <button
              type="button"
              className="math-video-seek-btn"
              onClick={() => seekRelative(10)}
              title="Avancer de 10s"
              style={{
                background: "transparent",
                border: "none",
                color: "#cbd5e1",
                cursor: "pointer",
                padding: "4px 6px",
                display: "flex",
                alignItems: "center",
                gap: 2,
                fontSize: "0.75rem",
                fontWeight: 600,
                flexShrink: 0,
              }}
            >
              <RotateCw size={16} /> 10s
            </button>

            {/* Volume Control */}
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Activer le son" : "Couper le son"}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#cbd5e1",
                  cursor: "pointer",
                  padding: 4,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX size={18} />
                ) : volume < 50 ? (
                  <Volume1 size={18} />
                ) : (
                  <Volume2 size={18} />
                )}
              </button>
              <div className="math-video-volume-slider">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  style={{
                    width: 60,
                    height: 4,
                    accentColor: "var(--primary, #4361ee)",
                    cursor: "pointer",
                  }}
                />
              </div>
            </div>

            {/* Time Stamp */}
            <span className="math-video-time-stamp" style={{ color: "#94a3b8", fontSize: "0.8rem", fontWeight: 500, marginLeft: 2, whiteSpace: "nowrap" }}>
              <strong style={{ color: "#f8fafc" }}>{formatTime(currentTime)}</strong> / {formatTime(duration)}
            </span>
          </div>

          {/* Right Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, position: "relative", flexShrink: 0 }}>
            {/* Speed Selector Dropup */}
            <div style={{ position: "relative" }}>
              <button
                type="button"
                onClick={() => setShowSpeedMenu((prev) => !prev)}
                title="Vitesse de lecture"
                style={{
                  background: playbackRate !== 1 ? "rgba(67, 97, 238, 0.3)" : "rgba(255, 255, 255, 0.1)",
                  border: playbackRate !== 1 ? "1px solid #4361ee" : "1px solid rgba(255, 255, 255, 0.2)",
                  color: "#ffffff",
                  cursor: "pointer",
                  padding: "3px 7px",
                  borderRadius: 6,
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
              >
                {playbackRate}x
              </button>

              {showSpeedMenu && (
                <div
                  style={{
                    position: "absolute",
                    bottom: "calc(100% + 10px)",
                    right: 0,
                    background: "#0f172a",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    borderRadius: 8,
                    padding: 4,
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
                    zIndex: 10,
                    minWidth: 80,
                  }}
                >
                  {[0.75, 1, 1.25, 1.5, 1.75, 2].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => changeSpeed(rate)}
                      style={{
                        background: playbackRate === rate ? "rgba(67, 97, 238, 0.3)" : "transparent",
                        color: playbackRate === rate ? "#60a5fa" : "#e2e8f0",
                        border: "none",
                        padding: "5px 10px",
                        borderRadius: 4,
                        cursor: "pointer",
                        fontSize: "0.78rem",
                        fontWeight: playbackRate === rate ? 700 : 500,
                        textAlign: "left",
                      }}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Fullscreen Toggle */}
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen || isPseudoFullscreen ? "Quitter plein écran" : "Plein écran"}
              style={{
                background: "transparent",
                border: "none",
                color: "#cbd5e1",
                cursor: "pointer",
                padding: 4,
                display: "grid",
                placeItems: "center",
                borderRadius: 6,
                minWidth: 28,
                minHeight: 28,
                flexShrink: 0,
              }}
            >
              {isFullscreen || isPseudoFullscreen ? <Minimize size={19} /> : <Maximize size={19} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
