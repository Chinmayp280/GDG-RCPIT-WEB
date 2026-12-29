import { useState } from "react";
import MarioIcon from "./MarioIcon";

export default function UpcomingWorld({ tenure, isHighlighted, onExplore, onCoinPop }) {
  const [tileMessage, setTileMessage] = useState("");
  const [activeTile, setActiveTile] = useState(null);

  const handleTileClick = (tile, idx, event) => {
    setTileMessage(tile.msg);
    setActiveTile(idx);
    onCoinPop(event.currentTarget, "+100");
  };

  return (
    <div className="ta-container" id={tenure.anchor}>
      <article
        className={`ta-upcoming-card${isHighlighted ? " is-highlighted" : ""}`}
      >
        <div className="ta-upcoming-left">
          <div className="ta-upcoming-pills">
            <span className="ta-pill-gold-solid ta-mono">{tenure.level}</span>
            <span className="ta-pill-dark ta-mono">STATUS: UPCOMING</span>
            <span className="ta-pill-status ta-pill-upcoming ta-mono">✦ COMING SOON</span>
          </div>

          <div className="ta-upcoming-eyebrow ta-mono">
            03 / UPCOMING TENURE · {tenure.year}
          </div>
          <h2>
            THE NEXT<em>ADVENTURE</em>
          </h2>
          <div className="ta-upcoming-year ta-mono">
            TENURE YEAR: {tenure.year} · WORLD 04
          </div>
          <p className="ta-upcoming-quote">{tenure.quote}</p>

          <div className="ta-qtiles">
            {tenure.tiles.map((tile, idx) => (
              <button
                key={tile.label}
                type="button"
                className={`ta-qtile${activeTile === idx ? " tab-hit" : ""}`}
                onClick={(e) => handleTileClick(tile, idx, e)}
              >
                <span className="ta-qtile-mark">?</span>
                <span className="ta-qtile-label ta-mono">{tile.label}</span>
              </button>
            ))}
          </div>

          <div className="ta-qtile-msg ta-mono" role="status" aria-live="polite">
            {tileMessage}
          </div>

          <button
            type="button"
            className="ta-btn-primary"
            onClick={(e) => onExplore(e.currentTarget)}
          >
            <span className="ta-q-badge">?</span> Explore Upcoming Tenure <span>↗</span>
          </button>
        </div>

        <div className="ta-upcoming-preview">
          <span className="ta-upcoming-preview-kicker ta-mono">
            WORLD 04 / PLAYER SLOTS OPEN SOON
          </span>
          <div className="ta-upcoming-icons">
            <MarioIcon name="coin" />
            <MarioIcon name="block" className="ta-icon-center" />
            <MarioIcon name="star" />
          </div>
          <h3>{tenure.year} · Coming Soon</h3>
          <p>
            Roster and achievements remain locked until the official chapter onboarding
            begins. No spoilers—just pure potential.
          </p>
        </div>
      </article>
    </div>
  );
}
