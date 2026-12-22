import { useMemo } from "react";
import { ArrowRight, GraduationCap } from "../Icon.jsx";
import { TRACKS, getStructuredBranchSections } from "../../utils/trackConfig.js";

export default function BranchSelectorScreen({ currentTrackId = null, onSelect, onCancel = null }) {
  const countsByTrack = useMemo(() => {
    const out = {};
    for (const tr of TRACKS) {
      out[tr.id] = {
        sup: getStructuredBranchSections(tr.supBranchId).length,
        spe: getStructuredBranchSections(tr.speBranchId).length,
      };
    }
    return out;
  }, []);

  return (
    <div className="sd-gate-wrap">
      <div className="sd-gate-card">
        <div className="sd-gate-header">
          <div className="sd-gate-icon" aria-hidden="true">
            <GraduationCap size={26} />
          </div>
          <h1 className="sd-gate-title">Quelle est votre branche ?</h1>
          <p className="sd-gate-sub">
            Votre tableau de bord affiche exclusivement le programme officiel de votre filière (1re et 2e année).
          </p>
        </div>

        <div className="sd-gate-grid" role="list" aria-label="Choisir une filière CPGE">
          {TRACKS.map((track) => {
            const isCurrent = currentTrackId === track.id;
            const c = countsByTrack[track.id];
            return (
              <button
                key={track.id}
                type="button"
                className={`sd-gate-option ${isCurrent ? "is-current" : ""}`}
                style={{ "--track-accent": track.accent }}
                onClick={() => onSelect(track.id)}
              >
                <div className="sd-gate-opt-top">
                  <span className="sd-gate-opt-badge">{track.label}</span>
                  <ArrowRight size={16} className="sd-gate-opt-arrow" aria-hidden="true" />
                </div>
                <div className="sd-gate-opt-name">{track.fullLabel}</div>
                <div className="sd-gate-opt-desc">{track.subtitle}</div>
                <div className="sd-gate-opt-meta">
                  <span>{track.supLabel} · {c.sup} ch.</span>
                  <span className="sd-dot-sep" aria-hidden="true">•</span>
                  <span>{track.speLabel} · {c.spe} ch.</span>
                </div>
              </button>
            );
          })}
        </div>

        {onCancel && (
          <div className="sd-gate-footer">
            <button type="button" className="sd-ghost-btn" onClick={onCancel}>
              Annuler
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
