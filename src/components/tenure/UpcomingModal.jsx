import { useEffect, useRef } from "react";

export default function UpcomingModal({ tenure, isOpen, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="tenure-dialog"
      className="ta-modal-narrow"
      aria-labelledby="upcoming-modal-title"
      onClick={handleBackdropClick}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      {isOpen && tenure && (
        <>
          <div className="ta-modal-topbar">
            <div className="ta-modal-nav" />
            <div className="ta-modal-title-tag ta-mono">
              WORLD 04 · {tenure.year} BRIEFING
            </div>
            <button
              type="button"
              className="ta-modal-close"
              onClick={onClose}
              aria-label="Close upcoming tenure briefing"
            >
              ×
            </button>
          </div>

          <div className="ta-modal-scroll">
            <div className="ta-modal-kicker ta-mono">
              {tenure.world} · STATUS: UPCOMING
            </div>
            <h2 id="upcoming-modal-title">
              {tenure.year} – {tenure.era}
            </h2>
            <p className="ta-modal-desc">{tenure.summary}</p>

            <div className="ta-modal-section">
              <div className="ta-modal-sec-label ta-mono">
                OPEN COMMUNITY DOMAINS TO EXPLORE
              </div>
              <div className="ta-domain-grid">
                {tenure.domains.map((domain) => (
                  <div key={domain.name} className="ta-domain-card">
                    <strong style={{ color: domain.color }}>{domain.name}</strong>
                    <p>{domain.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="ta-modal-section">
              <div className="ta-modal-sec-label ta-mono">
                HOW TO PREPARE FOR LEVEL 04
              </div>
              <ul className="ta-bullet-list" style={{ "--world-accent": tenure.accent }}>
                {tenure.prepare.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
