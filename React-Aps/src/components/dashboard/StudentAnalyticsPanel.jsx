import { ArrowRight, Play, Target, TrendingUp } from "../Icon.jsx";
import { DOMAIN_META } from "../../utils/trackConfig.js";
import { MASTERY_LEVELS, getMasteryMeta } from "../../services/studentProgressService.js";
import { formatVideoTime } from "../../utils/videoKey.js";

/**
 * Collapsible Analytics panel behind the "Analyser" pill on the student dashboard.
 * Shows domain bars (Algèbre / Analyse / Probabilité), mastery distribution,
 * smart priority recommendations, and video watch progress summary.
 */
export default function StudentAnalyticsPanel({
  allChapters = [],
  progressMapByBranch = {},
  videoStats = { started: 0, completed: 0, lastVideo: null },
  onJumpToChapter,
  onResumeVideo,
}) {
  // 1. Domain breakdown
  const domains = ["algebre", "analyse", "probabilite"].map((domKey) => {
    const items = allChapters.filter((c) => c.domain === domKey);
    const completed = items.filter((c) => progressMapByBranch[c.branchId]?.[c.progressKey]?.is_completed).length;
    const evaluated = items.filter((c) => (progressMapByBranch[c.branchId]?.[c.progressKey]?.mastery_level || 0) > 0);
    const avg =
      evaluated.length > 0
        ? evaluated.reduce((sum, c) => sum + (progressMapByBranch[c.branchId]?.[c.progressKey]?.mastery_level || 0), 0) /
          evaluated.length
        : 0;
    const pct = items.length > 0 ? Math.round((completed / items.length) * 100) : 0;
    return { ...DOMAIN_META[domKey], total: items.length, completed, pct, avg };
  }).filter((d) => d.total > 0);

  // 2. Mastery level distribution (0..4)
  const levelCounts = [0, 0, 0, 0, 0];
  for (const ch of allChapters) {
    const lvl = Number(progressMapByBranch[ch.branchId]?.[ch.progressKey]?.mastery_level || 0);
    const safe = lvl >= 0 && lvl <= 4 ? lvl : 0;
    levelCounts[safe] += 1;
  }
  const totalCh = Math.max(1, allChapters.length);

  // 3. Priority recommendations (unchecked chapters with low mastery or pending high-priority reminders)
  const priorities = allChapters
    .map((ch) => {
      const rec = progressMapByBranch[ch.branchId]?.[ch.progressKey];
      const completed = Boolean(rec?.is_completed);
      const mastery = Number(rec?.mastery_level || 0);
      const tasks = Array.isArray(rec?.custom_tasks) ? rec.custom_tasks.filter((t) => !t.done) : [];
      const highTasks = tasks.filter((t) => t.priority === "haute").length;
      if (completed && highTasks === 0 && mastery >= 3) return null;
      let score = 0;
      if (!completed) score += 20;
      if (mastery === 1) score += 30;
      else if (mastery === 2) score += 16;
      else if (mastery === 0) score += 10;
      score += highTasks * 25 + tasks.length * 6;
      const reason =
        highTasks > 0
          ? `${highTasks} rappel${highTasks > 1 ? "s" : ""} prioritaire${highTasks > 1 ? "s" : ""}`
          : mastery === 1
          ? "À reprendre (niveau faible)"
          : mastery === 2
          ? "À consolider (niveau moyen)"
          : tasks.length > 0
          ? `${tasks.length} exercice${tasks.length > 1 ? "s" : ""} noté${tasks.length > 1 ? "s" : ""}`
          : "Non commencé";
      return { ch, score, mastery, reason };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return (
    <section className="sd-analytics" aria-label="Analyse de la progression">
      <div className="sd-analytics-grid">
        {/* Card 1: Domains */}
        <div className="sd-an-card">
          <div className="sd-an-head">
            <TrendingUp size={15} aria-hidden="true" />
            <h3>Avancement par domaine</h3>
          </div>
          <div className="sd-dom-list">
            {domains.map((dom) => (
              <div key={dom.id} className="sd-dom-row">
                <div className="sd-dom-top">
                  <span className="sd-dom-label">
                    <span className="sd-dot" style={{ background: dom.color }} aria-hidden="true" />
                    {dom.label}
                  </span>
                  <span className="sd-dom-nums">
                    {dom.completed}/{dom.total} · {dom.pct}%
                    {dom.avg > 0 && (
                      <span className="sd-dom-avg"> · {dom.avg.toFixed(1)}/4</span>
                    )}
                  </span>
                </div>
                <progress
                  className={`sd-lin-prog dom-${dom.id}`}
                  value={dom.completed}
                  max={Math.max(1, dom.total)}
                  aria-label={`${dom.label} : ${dom.pct}%`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Card 2: Mastery distribution + Video summary */}
        <div className="sd-an-card">
          <div className="sd-an-head">
            <Target size={15} aria-hidden="true" />
            <h3>Répartition de maîtrise</h3>
          </div>
          <div className="sd-dist-bar" role="img" aria-label="Répartition des chapitres par niveau">
            {[4, 3, 2, 1, 0].map((lvl) => {
              const count = levelCounts[lvl];
              if (count === 0) return null;
              const meta = getMasteryMeta(lvl);
              return (
                <div
                  key={lvl}
                  className={`sd-dist-seg tone-${meta.tone}`}
                  style={{ width: `${(count / totalCh) * 100}%` }}
                  title={`${meta.label} : ${count} chapitre${count > 1 ? "s" : ""}`}
                />
              );
            })}
          </div>
          <div className="sd-dist-legend">
            {MASTERY_LEVELS.map((m) => (
              <div key={m.level} className="sd-dist-leg-item">
                <span className={`ak-gauge-pill-dot tone-${m.tone}`} aria-hidden="true" />
                <span>{m.short}</span>
                <strong>{levelCounts[m.level]}</strong>
              </div>
            ))}
          </div>

          {(videoStats.started > 0 || videoStats.completed > 0) && (
            <div className="sd-vid-summary">
              <div className="sd-vid-summary-stats">
                <Play size={13} aria-hidden="true" />
                <span>
                  <strong>{videoStats.completed}</strong> vidéo{videoStats.completed > 1 ? "s" : ""} terminée{videoStats.completed > 1 ? "s" : ""} ·{" "}
                  <strong>{videoStats.started}</strong> en cours
                </span>
              </div>
              {videoStats.lastVideo && !videoStats.lastVideo.is_completed && videoStats.lastVideo.video_url && (
                <button
                  type="button"
                  className="sd-vid-resume-btn"
                  onClick={() => onResumeVideo?.(videoStats.lastVideo)}
                >
                  Reprendre ({formatVideoTime(videoStats.lastVideo.position_seconds)})
                </button>
              )}
            </div>
          )}
        </div>

        {/* Card 3: Priority recommendations */}
        <div className="sd-an-card">
          <div className="sd-an-head">
            <ArrowRight size={15} aria-hidden="true" />
            <h3>Priorités conseillées</h3>
          </div>
          {priorities.length === 0 ? (
            <p className="sd-an-empty">Excellent travail : tous les chapitres sont bien avancés.</p>
          ) : (
            <ul className="sd-prio-list">
              {priorities.map(({ ch, reason, mastery }) => {
                const meta = getMasteryMeta(mastery);
                return (
                  <li key={`${ch.branchId}-${ch.id}`}>
                    <button
                      type="button"
                      className="sd-prio-item"
                      onClick={() => onJumpToChapter?.(ch.branchId, ch.id)}
                    >
                      <span className="sd-prio-code">{ch.yearTag} · {ch.code}</span>
                      <span className="sd-prio-title">{ch.titre}</span>
                      <span className={`sd-prio-reason tone-${meta.tone}`}>{reason}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
