import MarioIcon from "./MarioIcon";

export default function TenureHero({ tenures, onJump }) {
  const leftCards = tenures.slice(0, 2);
  const rightCards = tenures.slice(2, 4);

  const renderCard = (tenure) => (
    <button
      key={tenure.id}
      type="button"
      className={`ta-holo-card ${tenure.cardClass}`}
      onClick={(e) => onJump(tenure.anchor, tenure.id, e.currentTarget)}
      aria-label={`Jump to ${tenure.level}: ${tenure.year}`}
    >
      <span className="ta-holo-card-level ta-mono">
        {tenure.level} / {tenure.year}
      </span>
      <MarioIcon name={tenure.icon} />
      <div className="ta-holo-card-foot">
        <strong>{tenure.cardEra}</strong>
        <span className="ta-mono">JUMP TO {tenure.level}</span>
      </div>
    </button>
  );

  return (
    <>
      <div className="ta-hero">
        <div className="ta-hero-orbits" aria-hidden="true" />
        <div className="ta-stars" aria-hidden="true" />
        <div className="ta-decor-cloud" aria-hidden="true" />
        <MarioIcon name="pipe" className="ta-decor-pipe" />
        <MarioIcon name="shell" className="ta-decor-shell" />

        <div className="ta-hero-top ta-mono">
          <span className="ta-hero-top-left">
            <i className="ta-live-dot" /> GDG ON CAMPUS RCPIT · TENURE ARCHIVE
          </span>
          <span>WORLDS 01–04 / CHAPTER LOG</span>
        </div>

        <div className="ta-hero-stage">
          <div className="ta-deck" aria-label="Chapter levels 1 and 2">
            {leftCards.map(renderCard)}
          </div>

          <div className="ta-hero-copy">
            <div className="ta-hero-kicker ta-mono">
              <span>✦</span>GDG ON CAMPUS RCPIT · TENURE ARCHIVE<span>✦</span>
            </div>
            <h1 id="tenures-title">
              OUR<em>JOURNEY</em>
            </h1>
            <p className="ta-hero-subtitle">
              Three Years of Building, Learning &amp; Leading.
            </p>
            <div className="ta-hero-actions">
              <button
                type="button"
                className="ta-btn-primary"
                onClick={(e) => onJump("timeline", null, e.currentTarget)}
              >
                <span className="ta-q-badge">?</span> Explore Chapters <span>↘</span>
              </button>
              <button
                type="button"
                className="ta-btn-ghost ta-mono"
                onClick={(e) => onJump("tenure-2026-27", "2026-27", e.currentTarget)}
              >
                <span>★</span> 2026–27 NEXT ADVENTURE
              </button>
            </div>
            <div className="ta-hero-note ta-mono">
              SELECT A WORLD BELOW TO INSPECT TEAM, EVENTS &amp; GALLERY.
            </div>
          </div>

          <div className="ta-deck" aria-label="Chapter levels 3 and 4">
            {rightCards.map(renderCard)}
          </div>
        </div>

        <div className="ta-brick-row" aria-hidden="true" />
      </div>

      <div className="ta-hero-bottom ta-mono">
        <span className="ta-hero-bottom-left">
          <i className="ta-hero-bottom-dot" /> 3 WORLDS CLEARED · 1 NEW ADVENTURE LOADING
        </span>
        <a
          href="#timeline"
          onClick={(e) => {
            e.preventDefault();
            onJump("timeline", null, e.currentTarget);
          }}
        >
          WARP TO LEVEL MAP ↓
        </a>
      </div>

      <div className="ta-ticker" aria-hidden="true">
        <div className="ta-ticker-track">
          <span>
            2023–24 FIRST CHAPTER &nbsp; / &nbsp; 2024–25 SECOND CHAPTER &nbsp; / &nbsp; 2025–26
            THIRD CHAPTER &nbsp; / &nbsp; 2026–27 THE NEXT ADVENTURE &nbsp; / &nbsp;
          </span>
          <span>
            2023–24 FIRST CHAPTER &nbsp; / &nbsp; 2024–25 SECOND CHAPTER &nbsp; / &nbsp; 2025–26
            THIRD CHAPTER &nbsp; / &nbsp; 2026–27 THE NEXT ADVENTURE &nbsp; / &nbsp;
          </span>
        </div>
      </div>
    </>
  );
}
