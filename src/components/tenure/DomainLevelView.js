import React from 'react';
import { getTotalOrganizersCount } from '../../data/teamData';
import { OrganizerCard } from './OrganizerCard';
import {
  PixelFlag,
  PixelStar,
  PixelWarpPipe,
  PowerUpIcon,
} from './PixelArt';

export function DomainLevelView({ domain, onBack }) {
  const totalOrganizers = getTotalOrganizersCount(domain);

  return (
    <div
      className="level-view"
      style={{ '--level-accent': domain.accentColor }}
    >
      {/* Top Level Controls */}
      <div className="level-topbar">
        <button
          type="button"
          className="pipe-back-btn"
          onClick={onBack}
          aria-label="Back to domain heads world map"
        >
          <PixelWarpPipe size={22} />
          <span>◀ BACK TO WORLD MAP</span>
        </button>

        <div className="level-biome-pill">
          <PixelStar size={16} />
          <span>
            {domain.worldCode} • {domain.biomeLabel}
          </span>
        </div>
      </div>

      {/* Prominent Domain Head Showcase (or GDG Organizers Intro Banner) */}
      <section
        className="level-head-showcase"
        aria-label={
          domain.hideHeadShowcase
            ? `${domain.domainName} Overview`
            : `${domain.domainName} Head`
        }
      >
        <div className="level-head-ribbon">
          <span className="level-head-ribbon-title">
            <PowerUpIcon type={domain.powerUp} size={22} />
            <span>
              {domain.worldCode}: {domain.levelTitle}
            </span>
          </span>
          <span className="level-head-ribbon-tag">
            {domain.hideHeadShowcase ? 'GDG ORGANIZERS' : 'DOMAIN CAPTAIN'}
          </span>
        </div>

        {domain.hideHeadShowcase ? (
          <div className="level-head-details">
            <h3 className="level-head-name">GDG Organizers</h3>
            {domain.head.description && (
              <p className="level-head-bio">{domain.head.description}</p>
            )}
            <div className="level-head-stats">
              <span className="level-stat-chip">
                COMMUNITY: GOOGLE DEVELOPER GROUPS (GDG)
              </span>
              <span className="level-stat-chip">
                TOTAL ORGANIZERS: {totalOrganizers}
              </span>
            </div>
          </div>
        ) : (
          <div className="level-head-content">
            <div className="pixel-portrait-frame pixel-portrait-frame--lg">
              <img
                src={domain.head.photo}
                alt={`${domain.head.name} - ${domain.head.designation}`}
                className="pixel-portrait-img"
              />
            </div>

            <div className="level-head-details">
              <h3 className="level-head-name">{domain.head.name}</h3>
              <span className="level-head-designation">
                {domain.head.designation}
              </span>
              {domain.head.description && (
                <p className="level-head-bio">{domain.head.description}</p>
              )}

              <div className="level-head-stats">
                <span className="level-stat-chip">
                  DOMAIN: {domain.domainName.toUpperCase()}
                </span>
                <span className="level-stat-chip">
                  SQUADS: {domain.organizerGroups.length}
                </span>
                <span className="level-stat-chip">
                  ORGANIZERS: {totalOrganizers}
                </span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Organizers Grouped by Stage */}
      <div
        className="organizer-groups-stack"
        aria-label={`${domain.domainName} Organizers`}
      >
        {domain.organizerGroups.map((group) => (
          <section key={group.id} className="organizer-group-block">
            <header className="organizer-group-header">
              <h4 className="organizer-group-title">
                <PowerUpIcon type={domain.powerUp} size={20} />
                <span>{group.title}</span>
              </h4>
              <span className="organizer-group-badge">
                {group.stageTag} • {group.organizers.length}{' '}
                {group.organizers.length === 1 ? 'MEMBER' : 'MEMBERS'}
              </span>
            </header>

            <div className="organizers-grid">
              {group.organizers.map((organizer) => (
                <OrganizerCard key={organizer.id} organizer={organizer} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Bottom Flagpole Exit Bar */}
      <div className="level-bottom-bar">
        <div className="level-clear-note">
          <PixelFlag size={24} />
          <span>
            Level Explored! Return to the World Map to inspect other Google Developer Groups (GDG) domains.
          </span>
        </div>

        <button type="button" className="pipe-back-btn" onClick={onBack}>
          <PixelWarpPipe size={20} />
          <span>◀ BACK TO DOMAINS</span>
        </button>
      </div>
    </div>
  );
}
