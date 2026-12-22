import MarioIcon from "./MarioIcon";

export function MediaPlaceholder({ tenure }) {
  return (
    <div className="ta-media-box">
      {tenure.photo ? (
        <img src={tenure.photo} alt={`${tenure.year} team photo`} />
      ) : (
        <>
          <MarioIcon name={tenure.icon} />
          <span className="ta-media-pill ta-mono">
            PLACEHOLDER · ADD {tenure.year} TEAM PHOTO
          </span>
          <p>{tenure.photoHint}</p>
        </>
      )}
    </div>
  );
}

export function LeadBox({ tenure }) {
  return (
    <div className="ta-lead-box">
      <div className="ta-lead-icon">
        <MarioIcon name={tenure.icon} />
      </div>
      <div>
        <span className="ta-lead-kicker ta-mono">{tenure.lead.title}</span>
        <strong>{tenure.lead.name}</strong>
        <small>{tenure.lead.role}</small>
      </div>
    </div>
  );
}

export default function WorldCard({ tenure, isHighlighted, onExplore }) {
  return (
    <article
      id={tenure.anchor}
      className={`ta-world-card${isHighlighted ? " is-highlighted" : ""}`}
      style={{ "--world-accent": tenure.accent }}
    >
      <div className="ta-world-head">
        <div className="ta-world-head-left">
          <span className="ta-level-pill ta-mono">{tenure.level}</span>
          <span className="ta-world-sub ta-mono">{tenure.world}</span>
        </div>
        <span className="ta-pill-status ta-pill-done ta-mono">STATUS: COMPLETED ✓</span>
      </div>

      <div className="ta-world-body">
        <div className="ta-world-left">
          <MediaPlaceholder tenure={tenure} />
          <LeadBox tenure={tenure} />
          <div className="ta-meta-strip">
            {tenure.meta.map((item) => (
              <div key={item.label}>
                <span className="ta-mono">{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="ta-world-right">
          <h3>
            {tenure.year} – <em>{tenure.era}</em>
          </h3>
          <p className="ta-world-desc">{tenure.summary}</p>

          <div className="ta-sub-label ta-mono">CORE TEAM MEMBERS</div>
          <div className="ta-chips">
            {tenure.roster.map((member) => (
              <span key={member.role} className="ta-chip">
                {member.name} · {member.role}
              </span>
            ))}
          </div>

          <div className="ta-world-cols">
            <div>
              <div className="ta-sub-label ta-mono">MAJOR EVENTS &amp; ACTIVITIES</div>
              <ul className="ta-bullet-list">
                {tenure.events.map((ev) => (
                  <li key={ev.title}>
                    {ev.title}
                    <small>{ev.meta}</small>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="ta-sub-label ta-mono">KEY ACHIEVEMENTS</div>
              <ul className="ta-bullet-list">
                {tenure.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="ta-world-actions">
            <button
              type="button"
              className="ta-btn-primary"
              onClick={(e) => onExplore(tenure, e.currentTarget)}
            >
              <span className="ta-q-badge">?</span> Explore Tenure <span>↗</span>
            </button>
            <span className="ta-world-actions-note ta-mono">
              {tenure.gallery.length} GALLERY SLOTS · FULL ROSTER INSIDE
            </span>
          </div>
        </div>
      </div>

      <div className="ta-card-brick" aria-hidden="true" />
    </article>
  );
}
