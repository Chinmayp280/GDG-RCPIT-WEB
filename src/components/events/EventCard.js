import React from 'react';
import {
  formatCountdown,
  getStatusMeta,
  isRegistrationAvailable,
} from '../../data/upcomingEventsData';
import { PixelCoin, PixelStar, PowerUpIcon } from '../tenure/PixelArt';

export function EventCard({ event, nowMs, onViewDetails, onRegister }) {
  const statusMeta = getStatusMeta(event.status);
  const canRegister = isRegistrationAvailable(event.status);
  const countdown = formatCountdown(event.eventDate, nowMs);

  return (
    <article
      className={`event-card-shell ${event.featured ? 'is-featured' : ''}`}
      style={{ '--card-accent': event.accentColor || '#E52521' }}
    >
      <div className="event-card-coin" aria-hidden="true">
        <PixelCoin size={24} />
      </div>

      {/* Colored Mario Cartridge Top Bar */}
      <div className="event-card-top">
        <span className="event-card-category">
          <PowerUpIcon type={event.powerUp} size={16} />
          <span>{event.category}</span>
        </span>
        <span className={`event-status-badge ${statusMeta.className}`}>
          {event.status}
        </span>
      </div>

      {/* Banner Image */}
      <button
        type="button"
        className="event-card-banner-btn"
        onClick={() => onViewDetails(event)}
        aria-label={`View details for ${event.title}`}
      >
        <img
          src={event.banner}
          alt={`${event.title} banner`}
          className="event-card-banner"
          loading="lazy"
        />
        <div className="event-banner-chips">
          {event.featured && (
            <span className="event-featured-chip">
              <PixelStar size={14} />
              <span>FEATURED ADVENTURE</span>
            </span>
          )}
          {event.isSample && (
            <span className="event-sample-chip">SAMPLE</span>
          )}
        </div>
      </button>

      {/* Card Body */}
      <div className="event-card-body">
        <h3 className="event-card-title">{event.title}</h3>
        <p className="event-card-desc">{event.shortDescription}</p>

        <dl className="event-card-meta">
          <div>
            <dt>DATE</dt>
            <dd>{event.dateLabel}</dd>
          </div>
          <div>
            <dt>TIME</dt>
            <dd>{event.timeLabel}</dd>
          </div>
          <div>
            <dt>{event.mode === 'Online' ? 'PLATFORM' : 'VENUE'}</dt>
            <dd>
              <span className="event-mode-tag">{event.mode}</span>
              <span>{event.venue}</span>
            </dd>
          </div>
        </dl>

        {(countdown || event.seatsLabel) && (
          <div className="event-card-extras">
            {countdown && (
              <span className="event-countdown-chip">
                ⏱ {countdown.label}
              </span>
            )}
            {event.seatsLabel && (
              <span className="event-seats-chip">{event.seatsLabel}</span>
            )}
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="event-card-footer">
        <button
          type="button"
          className="event-details-btn"
          onClick={() => onViewDetails(event)}
        >
          DETAILS
        </button>

        <button
          type="button"
          className={`event-register-btn ${canRegister ? '' : 'is-disabled'}`}
          disabled={!canRegister}
          onClick={() => onRegister(event)}
          aria-label={
            canRegister
              ? `Register now for ${event.title}`
              : `Registration unavailable for ${event.title} (${event.status})`
          }
        >
          {canRegister
            ? 'REGISTER NOW ▶'
            : event.status === 'Full'
              ? 'EVENT FULL'
              : 'CLOSED'}
        </button>
      </div>
    </article>
  );
}
