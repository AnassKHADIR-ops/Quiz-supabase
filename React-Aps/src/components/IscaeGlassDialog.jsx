import { useEffect, useId, useRef } from "react";
import { X } from "./Icon.jsx";

/**
 * Modale en verre dépoli (frosted glass) basée sur l'élément natif <dialog closedby="any">.
 * - Gère nativement le top-layer, le focus, la touche Échap et le retour de focus.
 * - Ajoute le fallback light-dismiss (clic extérieur) pour Safari si closedBy est absent.
 * - Sur mobile (< 640px), s'affiche en feuille basse élégante (bottom sheet).
 */
export default function IscaeGlassDialog({
  open,
  onClose,
  title,
  kicker,
  subtitle,
  headerActions = null,
  wide = false,
  children,
}) {
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    if (!dialog.open && typeof dialog.showModal === "function") {
      dialog.showModal();
    }

    const handleClose = () => {
      dialog.returnValue = "";
      onCloseRef.current?.();
    };
    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss pour navigateurs sans closedby="any" (ex. Safari)
    let handleDown = null;
    let handleUp = null;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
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
      handleDown = (e) => {
        pressedOutside = isOutside(e);
      };
      handleUp = (e) => {
        if (pressedOutside && isOutside(e) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", handleDown);
      dialog.addEventListener("pointerup", handleUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (handleDown) dialog.removeEventListener("pointerdown", handleDown);
      if (handleUp) dialog.removeEventListener("pointerup", handleUp);
      if (dialog.open) {
        try {
          dialog.close();
        } catch {
          // Ignore if already detached
        }
      }
    };
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      className={`iscae-glass-dialog ${wide ? "is-wide" : ""}`}
      closedby="any"
      aria-labelledby={titleId}
    >
      <div className="iscae-glass-dialog-head">
        <div className="iscae-glass-dialog-titles">
          {kicker && <span className="iscae-glass-dialog-kicker">{kicker}</span>}
          <h2 id={titleId} className="iscae-glass-dialog-title">
            {title}
          </h2>
          {subtitle && <p className="iscae-glass-dialog-sub">{subtitle}</p>}
        </div>
        <div className="iscae-glass-dialog-actions">
          {headerActions}
          <button
            type="button"
            className="iscae-glass-close"
            onClick={() => dialogRef.current?.close()}
            aria-label="Fermer la fenêtre"
            autoFocus
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="iscae-glass-dialog-body">{children}</div>
    </dialog>
  );
}
