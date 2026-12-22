import { useEffect, useRef, useState } from "react";
import { MASTERY_LEVELS, getMasteryMeta } from "../../services/studentProgressService.js";

/**
 * Compact Apple-instrument SVG needle gauge (0–4 scale) with 1-click inline popover.
 */
export default function MiniMasteryNeedle({ level = 0, onChange, chapterTitle = "", showValue = true }) {
  const safeLevel = Number.isInteger(Number(level)) ? Number(level) : 0;
  const meta = getMasteryMeta(safeLevel);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDocDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDocDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDocDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="sd-needle-wrap" ref={wrapRef}>
      <button
        type="button"
        className={`sd-needle-btn tone-${meta.tone}`}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-label={`Niveau de maîtrise ${chapterTitle ? `de ${chapterTitle} ` : ""}: ${meta.label}`}
        title={`Maîtrise : ${meta.label} (cliquer pour modifier)`}
      >
        <svg viewBox="0 0 36 22" className="sd-needle-svg" aria-hidden="true">
          <path
            d="M 4 19 A 14 14 0 0 1 32 19"
            fill="none"
            className="sd-needle-track"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {safeLevel > 0 && (
            <path
              d="M 4 19 A 14 14 0 0 1 32 19"
              fill="none"
              className={`sd-needle-arc tone-${meta.tone}`}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray="44"
              strokeDashoffset={44 - (safeLevel / 4) * 44}
            />
          )}
          <g
            className="sd-needle-hand-g"
            style={{ transform: `rotate(${meta.angle}deg)` }}
          >
            <line
              x1="18"
              y1="19"
              x2="18"
              y2="6.5"
              className={`sd-needle-hand tone-${meta.tone}`}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
          <circle cx="18" cy="19" r="2.4" className={`sd-needle-hub tone-${meta.tone}`} />
        </svg>
        {showValue && (
          <span className="sd-needle-val">{safeLevel === 0 ? "—" : `${safeLevel}/4`}</span>
        )}
      </button>

      {open && (
        <div
          className="sd-needle-popover"
          role="menu"
          aria-label="Choisir le niveau de maîtrise"
          onClick={(e) => e.stopPropagation()}
        >
          {MASTERY_LEVELS.map((m) => {
            const active = safeLevel === m.level;
            return (
              <button
                key={m.level}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                className={`sd-needle-opt tone-${m.tone} ${active ? "on" : ""}`}
                onClick={() => {
                  onChange?.(m.level);
                  setOpen(false);
                }}
              >
                <span className={`ak-gauge-pill-dot tone-${m.tone}`} aria-hidden="true" />
                <span className="sd-needle-opt-lbl">{m.short}</span>
                <span className="sd-needle-opt-num">{m.level}/4</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
