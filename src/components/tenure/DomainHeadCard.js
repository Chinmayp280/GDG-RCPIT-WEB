import React from 'react';
import { getTotalOrganizersCount } from '../../data/teamData';
import { PixelCoin, PowerUpIcon } from './PixelArt';

export function DomainHeadCard({ domain, onSelect }) {
  const totalOrganizers = getTotalOrganizersCount(domain);

  return (
    <div className="domain-card-wrap">
      <div className="domain-hover-coin" aria-hidden="true">
        <PixelCoin size={26} />
      </div>

      <button
        type="button"
        className="domain-head-card"
        style={{ '--card-accent': domain.accentColor }}
        onClick={() => onSelect(domain)}
        aria-label={
          domain.hideHeadShowcase
            ? `Enter ${domain.domainName} level with ${totalOrganizers} GDG Organizers`
            : `Enter ${domain.domainName} level led by ${domain.head.name}, ${domain.head.designation}`
        }
      >
        <div className="domain-card-top">
          <span className="domain-world-tag">{domain.worldCode}</span>
          <PowerUpIcon type={domain.powerUp} size={22} />
        </div>

        <div className="domain-card-body">
          <div className="domain-avatar-row">
            <div className="pixel-portrait-frame">
              <img
                src={domain.head.photo}
                alt={`${domain.head.name} - ${domain.head.designation}`}
                className="pixel-portrait-img"
                loading="lazy"
              />
            </div>

            <div className="domain-head-identity">
              <h3 className="domain-head-name">{domain.head.name}</h3>
              <span className="domain-head-role">{domain.head.designation}</span>
            </div>
          </div>

          {domain.head.description && (
            <p className="domain-head-desc">{domain.head.description}</p>
          )}
        </div>

        <div className="domain-card-footer">
          <span className="domain-squad-count">
            {totalOrganizers} {totalOrganizers === 1 ? 'ORGANIZER' : 'ORGANIZERS'}
          </span>
          <span className="domain-enter-cta">ENTER LEVEL ▶</span>
        </div>
      </button>
    </div>
  );
}
