import MarioIcon from "./MarioIcon";

export default function TimelineProgression({ tenures, activeId, onSelect }) {
  return (
    <div className="ta-container" id="timeline">
      <div className="ta-section-head">
        <div>
          <div className="ta-eyebrow ta-mono">01 / INTERACTIVE JOURNEY TIMELINE</div>
          <h2>
            Level <em>progression.</em>
          </h2>
        </div>
        <p>
          Four chapters of GDG on Campus RCPIT. Click any level node to warp directly to that
          tenure.
        </p>
      </div>

      <div className="ta-timeline-shell">
        <nav className="ta-timeline-track" aria-label="Tenure level progression">
          {tenures.map((tenure) => {
            const isUpcoming = tenure.status === "upcoming";
            const isActive = activeId === tenure.id;
            return (
              <button
                key={tenure.id}
                type="button"
                className={`ta-node${isUpcoming ? " is-upcoming" : ""}${
                  isActive ? " is-active" : ""
                }`}
                style={{ "--node-accent": tenure.accent }}
                onClick={(e) => onSelect(tenure.anchor, tenure.id, e.currentTarget)}
              >
                <span className="ta-node-icon">
                  <MarioIcon name={tenure.icon} />
                </span>
                <span className="ta-node-level ta-mono">{tenure.level} →</span>
                <strong className="ta-node-year">{tenure.year}</strong>
                <span className="ta-node-sub ta-mono">{tenure.era}</span>
                <span
                  className={`ta-pill-status ta-mono ${
                    isUpcoming ? "ta-pill-upcoming" : "ta-pill-done"
                  }`}
                >
                  {isUpcoming ? "UPCOMING" : "✓ COMPLETED"}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="ta-timeline-legend ta-mono">
          <span className="ta-legend-green">● GREEN / COMPLETED TENURES (2023–26)</span>
          <span className="ta-legend-gold">? GOLD / UPCOMING ADVENTURE (2026–27)</span>
        </div>
      </div>
    </div>
  );
}
