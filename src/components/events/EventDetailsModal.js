import React, { useEffect, useRef } from 'react';
import {
  formatCountdown,
  getStatusMeta,
  isRegistrationAvailable,
} from '../../data/upcomingEventsData';
import { PixelStar, PowerUpIcon } from '../tenure/PixelArt';
import { EventRegistrationForm } from './EventRegistrationForm';

export function EventDetailsModal({
  event,
  mode,
  nowMs,
  onSwitchMode,
  onClose,
  onRegistered,
}) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (event) {
      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) {
          dialog.showModal();
        }
      } else {
        dialog.setAttribute('open', '');
      }
      closeBtnRef.current?.focus();
    } else if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    return undefined;
  }, [event]);

  useEffect(() => {
    if (!event) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [event, onClose]);

  if (!event) return null;

  const statusMeta = getStatusMeta(event.status);
  const canRegister = isRegistrationAvailable(event.status);
  const countdown = formatCountdown(event.eventDate, nowMs);

  return (
    <dialog
      ref={dialogRef}
      className="event-modal-dialog"
      style={{ '--modal-accent': event.accentColor || '#E52521' }}
      aria-labelledby="event-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="event-modal-shell">
        <div className="event-modal-ribbon">
          <span className="event-modal-ribbon-title">
            <PowerUpIcon type={event.powerUp} size={20} />
            <span>{event.category.toUpperCase()}</span>
            {event.isSample && (
              <span className="event-modal-sample-tag">SAMPLE</span>
            )}
          </span>

          <button
            ref={closeBtnRef}
            type="button"
            className="event-modal-close"
            onClick={onClose}
            aria-label="Close event dialog"
          >
            ✕
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="event-modal-tabs" role="tablist" aria-label="Event view">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'details'}
            className={`event-modal-tab ${mode === 'details' ? 'is-active' : ''}`}
            onClick={() => onSwitchMode('details')}
          >
            EVENT DETAILS
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'register'}
            className={`event-modal-tab ${mode === 'register' ? 'is-active' : ''}`}
            onClick={() => onSwitchMode('register')}
          >
            {canRegister ? 'REGISTER NOW' : `STATUS: ${event.status.toUpperCase()}`}
          </button>
        </div>

        <div className="event-modal-body">
          <div className="event-modal-hero">
            <img
              src={event.banner}
              alt={`${event.title} cover`}
              className="event-modal-banner"
            />
            <div className="event-modal-hero-info">
              <div className="event-modal-badges">
                <span className={`event-status-badge ${statusMeta.className}`}>
                  {statusMeta.badge}
                </span>
                {event.featured && (
                  <span className="event-featured-chip">
                    <PixelStar size={13} />
                    <span>FEATURED</span>
                  </span>
                )}
                {countdown && (
                  <span className="event-countdown-chip">
                    ⏱ {countdown.label}
                  </span>
                )}
              </div>
              <h2 id="event-modal-title" className="event-modal-title">
                {event.title}
              </h2>
              <p className="event-modal-sub">
                {event.dateLabel} • {event.timeLabel} • {event.mode} ({event.venue})
              </p>
            </div>
          </div>

          {mode === 'details' ? (
            <div className="event-details-content">
              <p className="event-details-desc">{event.fullDescription}</p>

              <div className="event-info-grid">
                <div className="event-info-box">
                  <span>DATE &amp; TIME</span>
                  <strong>{event.dateLabel}</strong>
                  <small>{event.timeLabel}</small>
                </div>
                <div className="event-info-box">
                  <span>{event.mode === 'Online' ? 'PLATFORM' : 'VENUE'}</span>
                  <strong>{event.venue}</strong>
                  <small>Mode: {event.mode}</small>
                </div>
                <div className="event-info-box">
                  <span>DEADLINE</span>
                  <strong>{event.registrationDeadline}</strong>
                  <small>{event.seatsLabel}</small>
                </div>
                <div className="event-info-box">
                  <span>ELIGIBILITY</span>
                  <strong>{event.eligibility}</strong>
                </div>
              </div>

              {event.objectives && event.objectives.length > 0 && (
                <section className="event-detail-list-block">
                  <h3>Event Objectives</h3>
                  <ul>
                    {event.objectives.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}

              {event.learnings && event.learnings.length > 0 && (
                <section className="event-detail-list-block">
                  <h3>What Participants Will Learn</h3>
                  <ul>
                    {event.learnings.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="event-modal-cta-bar">
                <button
                  type="button"
                  className={`event-register-btn event-register-btn--lg ${
                    canRegister ? '' : 'is-disabled'
                  }`}
                  disabled={!canRegister}
                  onClick={() => onSwitchMode('register')}
                >
                  {canRegister
                    ? 'REGISTER NOW ▶'
                    : event.status === 'Full'
                      ? 'EVENT FULL'
                      : 'REGISTRATION CLOSED'}
                </button>
              </div>
            </div>
          ) : (
            <EventRegistrationForm event={event} onRegistered={onRegistered} />
          )}
        </div>
      </div>
    </dialog>
  );
}
