import { useEffect, useRef, useState } from "react";
import MarioIcon from "./MarioIcon";
import { LeadBox, MediaPlaceholder } from "./WorldCard";

export default function TenureModal({
  tenures,
  activeIndex,
  onNavigate,
  onClose,
}) {
  const dialogRef = useRef(null);
  const scrollRef = useRef(null);
  const [selectedGallery, setSelectedGallery] = useState(null);

  const tenure = activeIndex !== null ? tenures[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (tenure && !dialog.open) {
      dialog.showModal();
    } else if (!tenure && dialog.open) {
      dialog.close();
    }
  }, [tenure]);

  useEffect(() => {
    setSelectedGallery(null);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [activeIndex]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="tenure-dialog"
      aria-labelledby="tenure-modal-title"
      onClick={handleBackdropClick}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      {tenure && (
        <>
          <div className="ta-modal-topbar">
            <div className="ta-modal-nav">
              <button
                type="button"
                disabled={activeIndex <= 0}
                onClick={() => onNavigate(activeIndex - 1)}
              >
                ← Prev
              </button>
              <button
                type="button"
                disabled={activeIndex >= tenures.length - 1}
                onClick={() => onNavigate(activeIndex + 1)}
              >
                Next →
              </button>
            </div>
            <div className="ta-modal-title-tag ta-mono">
              {tenure.level} · {tenure.year}
            </div>
            <button
              type="button"
              className="ta-modal-close"
              onClick={onClose}
              aria-label="Close tenure details"
            >
              ×
            </button>
          </div>

          <div className="ta-modal-scroll" ref={scrollRef}>
            <div className="ta-modal-head-grid">
              <MediaPlaceholder tenure={tenure} />
              <div>
                <div className="ta-modal-kicker ta-mono">
                  {tenure.world} · COMPLETED
                </div>
                <h2 id="tenure-modal-title">
                  {tenure.year} – {tenure.era}
                </h2>
                <p className="ta-modal-desc">{tenure.summary}</p>
                <LeadBox tenure={tenure} />
              </div>
            </div>

            <div className="ta-modal-section">
              <div className="ta-modal-sec-label ta-mono">01 / CORE TEAM ROSTER</div>
              <div className="ta-roster-grid">
                {tenure.roster.map((member) => (
                  <div key={member.role} className="ta-roster-card">
                    <strong>{member.name}</strong>
                    <small>{member.role}</small>
                    <span
                      className="ta-roster-domain"
                      style={{ color: member.color || tenure.accent }}
                    >
                      {member.domain}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="ta-modal-section">
              <div className="ta-modal-sec-label ta-mono">
                02 / MAJOR EVENTS &amp; ACTIVITIES
              </div>
              <ul className="ta-bullet-list" style={{ "--world-accent": tenure.accent }}>
                {tenure.events.map((ev) => (
                  <li key={ev.title}>
                    {ev.title}
                    <small>{ev.meta}</small>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ta-modal-section">
              <div className="ta-modal-sec-label ta-mono">
                03 / CHAPTER ACHIEVEMENTS
              </div>
              <ul className="ta-bullet-list" style={{ "--world-accent": tenure.accent }}>
                {tenure.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            </div>

            <div className="ta-modal-section">
              <div className="ta-modal-sec-label ta-mono">
                04 / PHOTO GALLERY (SELECT AN ITEM TO PREVIEW)
              </div>
              <div className="ta-gallery-grid">
                {tenure.gallery.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    className="ta-gallery-slot"
                    onClick={() => setSelectedGallery(item)}
                  >
                    <MarioIcon name={tenure.icon} />
                    <strong>{item.title}</strong>
                    <small>{item.caption}</small>
                  </button>
                ))}
              </div>

              {selectedGallery && (
                <div className="ta-gallery-preview">
                  <MarioIcon name={tenure.icon} />
                  <div>
                    <strong>{selectedGallery.title}</strong>
                    <p className="ta-modal-desc">
                      {selectedGallery.caption} ({tenure.year} archive slot)
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
