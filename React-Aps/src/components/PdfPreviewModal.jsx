import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  CheckCircle,
  Download,
  ExternalLink,
  FileText,
  Lock,
  Maximize,
  Minimize,
  PenLine,
  ShieldCheck,
  X,
} from "./Icon.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { getEmbedUrl, getDriveDownloadUrl } from "../utils/driveUtils.js";

const PUBLIC_DOWNLOAD_TYPES = new Set(["programme"]);
const MEMBER_DOWNLOAD_TYPES = new Set(["cours", "fiche", "livre", "exo", "enonce", "sujet", "support", "download"]);
const VIEW_ONLY_DRIVE_IDS = new Set(["1PNCUTDR-ALkAKzt6Wn3SBYzzDpk21vmD"]);

/**
 * Visionneuse PDF native (<dialog closedby="any">) avec barre multi-documents intégrée
 * et politique plateforme membre :
 * - Programmes officiels (`programme`) : téléchargeables librement
 * - Cours, séances à distance, fiches, ouvrages & énoncés :
 *     • Visiteur non inscrit / non validé : lecture sécurisée intégrée + bouton d'inscription pour télécharger
 *     • Membre approuvé (`isApproved`) : inspection + téléchargement illimité
 * - Corrigés PDF (`corr`) : lecture sécurisée avec filigrane nominatif pour les étudiants
 * - Professeur / Admin (`isStaff`) : accès complet (téléchargement + ouverture externe) sur tout
 *
 * Accepte :
 * - { title, url, allowDownload, strictViewOnly, docType, onClose }
 * - { doc, allowDownload, strictViewOnly, docType, onClose }
 * - { title, url, docs: [{ label, type, url, allowDownload, strictViewOnly }], initialIndex, allowDownload, strictViewOnly, docType, onClose }
 */
export function PdfPreviewModal({
  title,
  url,
  doc,
  docs,
  initialIndex = 0,
  initialPage = null,
  allowDownload,
  strictViewOnly = false,
  docType,
  onClose,
}) {
  const { user, isStaff, isApproved } = useAuth();
  const location = useLocation();
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const titleId = useId();
  const [activeIdx, setActiveIdx] = useState(initialIndex || 0);
  const [frameLoaded, setFrameLoaded] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const validDocs = Array.isArray(docs)
    ? docs.filter((d) => d && typeof d === "object" && d.url)
    : [];
  const hasSwitcher = validDocs.length >= 2;
  const safeIdx = hasSwitcher ? Math.min(Math.max(0, activeIdx), validDocs.length - 1) : 0;
  const activeDoc = hasSwitcher ? validDocs[safeIdx] : null;
  const currentEntry = activeDoc || (validDocs.length === 1 ? validDocs[0] : null);

  const baseTitle =
    title ||
    doc?.label ||
    doc?.title ||
    (doc?.year ? `Programme ${doc.year}` : "Document PDF");

  const displayTitle = activeDoc
    ? `${activeDoc.label}${baseTitle ? ` — ${baseTitle}` : ""}`
    : baseTitle;

  const rawUrl = currentEntry?.url || url || doc?.document_url || doc?.url || "";
  const hasUrl = Boolean(rawUrl);
  const safePage = Number.isInteger(Number(initialPage)) && Number(initialPage) > 0 ? Number(initialPage) : null;
  const baseEmbedUrl = getEmbedUrl(rawUrl, "pdf") || rawUrl;
  const isDriveEmbed = baseEmbedUrl.includes("drive.google.com");
  const embedUrl =
    safePage && !isDriveEmbed && !baseEmbedUrl.includes("#page=")
      ? `${baseEmbedUrl}#page=${safePage}`
      : baseEmbedUrl;
  const downloadUrl = getDriveDownloadUrl(rawUrl) || rawUrl;

  const resolvedType = String(
    currentEntry?.type || docType || doc?.type || ""
  ).toLowerCase();

  const isStrictViewOnly = useMemo(() => {
    if (strictViewOnly || currentEntry?.strictViewOnly || doc?.strictViewOnly) {
      return true;
    }
    for (const id of VIEW_ONLY_DRIVE_IDS) {
      if (rawUrl.includes(id)) return true;
    }
    if (/\bcnaem\b/i.test(displayTitle)) return true;
    if (resolvedType === "livre" && (allowDownload === false || currentEntry?.allowDownload === false || doc?.allowDownload === false)) {
      return true;
    }
    return false;
  }, [strictViewOnly, rawUrl, resolvedType, displayTitle, allowDownload, currentEntry, doc]);

  const isDownloadDisabled =
    isStrictViewOnly ||
    resolvedType === "corr" ||
    currentEntry?.allowDownload === false ||
    allowDownload === false ||
    doc?.allowDownload === false;

  const canDownload = useMemo(() => {
    // Ouvrages strictement en lecture seule (ex. CNAEM) : jamais téléchargeables, même pour les membres
    if (isStrictViewOnly) return false;
    if (isStaff) return true;
    if (PUBLIC_DOWNLOAD_TYPES.has(resolvedType)) return true;
    if (resolvedType === "corr") return false;
    if (currentEntry && typeof currentEntry.allowDownload === "boolean") {
      return currentEntry.allowDownload && isApproved;
    }
    if (typeof allowDownload === "boolean") {
      return allowDownload && (isApproved || PUBLIC_DOWNLOAD_TYPES.has(resolvedType));
    }
    if (typeof doc?.allowDownload === "boolean") {
      return doc.allowDownload && (isApproved || PUBLIC_DOWNLOAD_TYPES.has(resolvedType));
    }
    // Membre inscrit & validé : téléchargement illimité des cours, séances à distance, fiches, ouvrages et énoncés
    if (isApproved) {
      return !resolvedType || MEMBER_DOWNLOAD_TYPES.has(resolvedType);
    }
    return false;
  }, [isStrictViewOnly, isStaff, isApproved, resolvedType, currentEntry, allowDownload, doc]);

  const isProtected = !canDownload;
  const needsSignupForDownload = isProtected && !isApproved && !isDownloadDisabled;
  const signupTarget = `/signup?redirect=${encodeURIComponent(
    `${location.pathname}${location.search}`
  )}`;

  // Reset active index when a new document group opens
  useEffect(() => {
    setActiveIdx(initialIndex || 0);
  }, [initialIndex, url, doc]);

  // Reset loader whenever the iframe src changes
  useEffect(() => {
    setFrameLoaded(false);
  }, [embedUrl]);

  // Track native Fullscreen API state on the dialog
  useEffect(() => {
    const syncFs = () => {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      setIsFullscreen(Boolean(fsEl && fsEl === dialogRef.current));
    };
    document.addEventListener("fullscreenchange", syncFs);
    document.addEventListener("webkitfullscreenchange", syncFs);
    return () => {
      document.removeEventListener("fullscreenchange", syncFs);
      document.removeEventListener("webkitfullscreenchange", syncFs);
    };
  }, []);

  // Deter Ctrl+S / Ctrl+P save/print shortcuts on protected view-only documents
  useEffect(() => {
    if (!hasUrl || !isProtected) return;
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey) {
        const key = e.key.toLowerCase();
        if (key === "s" || key === "p") {
          e.preventDefault();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () => window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [hasUrl, isProtected]);

  const toggleInAppFullscreen = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog) return;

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

    if (dialog.requestFullscreen) {
      try {
        await dialog.requestFullscreen();
        return;
      } catch {
        // Fallback to maximized dialog viewport
      }
    } else if (dialog.webkitRequestFullscreen) {
      try {
        await dialog.webkitRequestFullscreen();
        return;
      } catch {
        // Fallback to maximized dialog viewport
      }
    }

    setIsExpanded((prev) => !prev);
  }, []);

  // Native <dialog> showModal() + close event + Safari pointer-position light-dismiss fallback.
  // Depends only on `hasUrl` (never on `rawUrl` or `onClose`) so parent re-renders
  // (e.g. setSearchParams transitions) or multi-doc tab switches never close/re-open the dialog.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !hasUrl) return;

    if (!dialog.open && typeof dialog.showModal === "function") {
      try {
        dialog.showModal();
      } catch {
        // Ignore if dialog is already open or detached
      }
    }

    const handleClose = () => {
      dialog.returnValue = "";
      setIsExpanded(false);
      // Ignore stale queued `close` events fired asynchronously after a cleanup->remount
      // cycle (e.g. React 18 StrictMode) when the dialog has already been re-opened.
      if (dialog.open) return;
      onCloseRef.current?.();
    };
    dialog.addEventListener("close", handleClose);

    // Fallback for browsers without native closedby="any" (e.g. Safari):
    // require both pointerdown and pointerup outside the dialog box so text-selection drags
    // ending on the backdrop do not accidentally dismiss the viewer.
    const supportsClosedBy =
      typeof HTMLDialogElement !== "undefined" &&
      "closedBy" in HTMLDialogElement.prototype;

    let handlePointerDown = null;
    let handlePointerUp = null;

    if (!supportsClosedBy) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      handlePointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      handlePointerUp = (e) => {
        if (pressedOutside && isOutside(e) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", handlePointerDown);
      dialog.addEventListener("pointerup", handlePointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (handlePointerDown) {
        dialog.removeEventListener("pointerdown", handlePointerDown);
      }
      if (handlePointerUp) {
        dialog.removeEventListener("pointerup", handlePointerUp);
      }
      if (dialog.open && typeof dialog.close === "function") {
        try {
          dialog.close();
        } catch {
          // Ignore if already detached
        }
      }
    };
  }, [hasUrl]);

  const handleCloseClick = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open && typeof dialog.close === "function") {
      dialog.close();
    } else {
      onCloseRef.current?.();
    }
  };

  if (!hasUrl) return null;

  const isWideView = isFullscreen || isExpanded;

  return (
    <dialog
      ref={dialogRef}
      className={`ak-dialog ${isExpanded ? "is-expanded" : ""}`}
      closedby="any"
      aria-labelledby={titleId}
      onContextMenu={isProtected ? (e) => e.preventDefault() : undefined}
    >
      <div className="ak-pdf-head">
        <span className="ak-pdf-badge">PDF{safePage ? ` · p.${safePage}` : ""}</span>
        <h1 className="ak-pdf-title" id={titleId} title={displayTitle}>
          {displayTitle}
        </h1>
        <div className="ak-pdf-actions">
          {isProtected ? (
            <>
              {needsSignupForDownload && !user && (
                <Link
                  to={signupTarget}
                  className="ak-pdf-btn ak-pdf-dl"
                  onClick={handleCloseClick}
                >
                  <Lock size={13} aria-hidden="true" />
                  <span className="ak-lbl">Télécharger (Membre)</span>
                </Link>
              )}
              <button
                type="button"
                className="ak-pdf-btn ak-pdf-tab"
                onClick={toggleInAppFullscreen}
                aria-pressed={isWideView}
                aria-label={isWideView ? "Réduire l'affichage" : "Plein écran"}
              >
                {isWideView ? (
                  <Minimize size={14} aria-hidden="true" />
                ) : (
                  <Maximize size={14} aria-hidden="true" />
                )}
                <span className="ak-lbl">{isWideView ? "Réduire" : "Plein écran"}</span>
              </button>
            </>
          ) : (
            <>
              {downloadUrl && (
                <a
                  className="ak-pdf-btn ak-pdf-dl"
                  href={downloadUrl}
                  download={downloadUrl.startsWith("/") ? "" : undefined}
                  target={downloadUrl.startsWith("/") ? undefined : "_blank"}
                  rel={downloadUrl.startsWith("/") ? undefined : "noopener noreferrer"}
                >
                  <Download size={14} aria-hidden="true" />
                  <span className="ak-lbl">Télécharger</span>
                </a>
              )}
              {rawUrl && (
                <a
                  className="ak-pdf-btn ak-pdf-tab"
                  href={rawUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="ak-lbl">Ouvrir</span>
                </a>
              )}
            </>
          )}
          <button
            type="button"
            className="ak-pdf-btn ak-pdf-close"
            onClick={handleCloseClick}
            aria-label="Fermer la visionneuse"
            autoFocus
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      {hasSwitcher && (
        <div className="ak-pdf-switcher" role="tablist" aria-label="Fichiers du dossier">
          <span className="ak-pdf-sw-label">Dossier :</span>
          {validDocs.map((item, idx) => {
            const isOn = idx === safeIdx;
            const isCorr = item.type === "corr";
            const isExo = item.type === "exo";
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isOn}
                className={`ak-pdf-sw-pill ${isOn ? "on" : ""} ${isCorr ? "is-corr" : ""}`}
                onClick={() => setActiveIdx(idx)}
              >
                {isCorr ? (
                  <CheckCircle size={13} aria-hidden="true" />
                ) : isExo ? (
                  <PenLine size={13} aria-hidden="true" />
                ) : (
                  <FileText size={13} aria-hidden="true" />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className={`ak-pdf-body ${isProtected ? "is-protected" : ""}`}>
        {!frameLoaded && (
          <div className="ak-pdf-loader" aria-hidden="true">
            <div className="ak-pdf-spinner" />
            <span>Chargement de l'aperçu PDF…</span>
          </div>
        )}
        <iframe
          key={embedUrl}
          title={displayTitle}
          src={embedUrl}
          allow="autoplay; fullscreen"
          allowFullScreen
          referrerPolicy="no-referrer"
          onLoad={() => setFrameLoaded(true)}
        />
        {isProtected && isDriveEmbed && (
          <div
            className="ak-pdf-drive-shield"
            aria-hidden="true"
            title="Document réservé à la lecture sur la plateforme"
            onContextMenu={(e) => e.preventDefault()}
          >
            <Lock size={14} aria-hidden="true" />
          </div>
        )}
      </div>
    </dialog>
  );
}

export default PdfPreviewModal;
