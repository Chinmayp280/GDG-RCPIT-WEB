import React from 'react';
import {
  PixelCamera,
  PixelFlag,
  PixelLock,
  PixelQuestionBlock,
  PixelScroll,
  PixelStar,
  PixelTrophy,
  PixelWarpPipe,
  PowerUpIcon,
} from './PixelArt';

const ARCHIVE_SECTION_LINKS = [
  { id: 'organizers', label: 'Organizers' },
  { id: 'domains', label: 'Domains' },
  { id: 'milestones', label: 'Milestones' },
  { id: 'events', label: 'Events' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'notes', label: 'Notes' },
];

function EmptyArchiveBlock({ icon, label, description, slotCount = 3 }) {
  return (
    <div className="archive-empty-box">
      <div className="archive-empty-top">
        {icon}
        <span className="archive-empty-badge">ARCHIVE SLOT READY</span>
      </div>
      <h5 className="archive-empty-title">{label}</h5>
      <p className="archive-empty-text">{description}</p>
      <div className="archive-empty-slots" aria-hidden="true">
        {Array.from({ length: slotCount }).map((_, idx) => (
          <div key={idx} className="archive-placeholder-slot">
            <PixelQuestionBlock size={22} />
            <span>TBD</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ChapterDetailView({
  chapter,
  prevChapter,
  nextChapter,
  onSelectChapter,
  onBack,
}) {
  const isUpcoming = chapter.status === 'upcoming';

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(`chapter-${chapter.id}-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className={`level-view archive-chapter-view ${
        isUpcoming ? 'archive-chapter-view--locked' : ''
      }`}
      style={{ '--level-accent': chapter.accentColor }}
    >
      {/* Top Level Controls */}
      <div className="level-topbar">
        <button
          type="button"
          className="pipe-back-btn"
          onClick={onBack}
          aria-label="Back to tenure timeline"
        >
          <PixelWarpPipe size={22} />
          <span>◀ BACK TO TIMELINE</span>
        </button>

        <div className="level-biome-pill">
          {isUpcoming ? <PixelLock size={16} /> : <PixelStar size={16} />}
          <span>
            {chapter.levelCode} • {chapter.biomeLabel}
          </span>
        </div>
      </div>

      {/* Chapter Banner Card */}
      <section
        className="level-head-showcase archive-chapter-banner"
        aria-label={`${chapter.worldCode} — ${chapter.year}`}
      >
        <div className="level-head-ribbon">
          <span className="level-head-ribbon-title">
            {isUpcoming ? (
              <PixelLock size={22} />
            ) : (
              <PowerUpIcon type={chapter.powerUp} size={22} />
            )}
            <span>
              {chapter.levelCode} • {chapter.worldCode} ({chapter.year})
            </span>
          </span>
          <span
            className={`level-head-ribbon-tag ${
              isUpcoming ? 'archive-ribbon-tag--soon' : ''
            }`}
          >
            {chapter.statusLabel}
          </span>
        </div>

        <div className="archive-banner-body">
          <div className="archive-banner-emblem" aria-hidden="true">
            {isUpcoming ? (
              <PixelQuestionBlock size={58} />
            ) : (
              <PowerUpIcon type={chapter.powerUp} size={58} />
            )}
          </div>

          <div className="level-head-details">
            <h3 className="level-head-name">
              {isUpcoming ? 'The Next Adventure' : chapter.title}
            </h3>
            <span className="level-head-designation">
              {chapter.subtitle} • {chapter.year}
            </span>
            <p className="level-head-bio">{chapter.overview}</p>

            <div className="level-head-stats">
              <span className="level-stat-chip">YEAR: {chapter.year}</span>
              <span className="level-stat-chip">
                STATUS: {isUpcoming ? 'COMING SOON' : 'ARCHIVED'}
              </span>
              {!isUpcoming && (
                <>
                  <span className="level-stat-chip">
                    ORGANIZERS: {chapter.organizers.length || 'TBD'}
                  </span>
                  <span className="level-stat-chip">
                    EVENTS: {chapter.events.length || 'TBD'}
                  </span>
                  <span className="level-stat-chip">
                    PHOTOS: {chapter.gallery.length || 'TBD'}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Quick Section Jump Tabs for Completed Chapters */}
        {!isUpcoming && (
          <nav
            className="archive-jump-nav"
            aria-label={`${chapter.year} archive sections`}
          >
            {ARCHIVE_SECTION_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="archive-jump-btn"
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </section>

      {isUpcoming ? (
        /* Upcoming / Locked Chapter 04 (2026–27) */
        <section
          className="archive-locked-stage"
          aria-label="Upcoming Tenure 2026–27 Preview"
        >
          <div className="archive-locked-header">
            <PixelLock size={34} />
            <div>
              <h4>STAGE LOCKED — COMING SOON</h4>
              <p>
                Official details for the 2026–27 chapter will unlock once the
                tenure archive is published.
              </p>
            </div>
          </div>

          <div className="archive-locked-grid">
            {[
              {
                title: 'Team Roster',
                note: 'Organizers & members locked until official announcement.',
              },
              {
                title: 'Domain Structure',
                note: 'Domain heads & squads awaiting release.',
              },
              {
                title: 'Milestones & Achievements',
                note: 'Highlights will unlock as the adventure unfolds.',
              },
              {
                title: 'Events & Activities',
                note: 'Workshops, jams, and sessions coming soon.',
              },
              {
                title: 'Photo Gallery',
                note: 'Snapshots from 2026–27 will appear here.',
              },
              {
                title: 'Historical Notes',
                note: 'Chapter timeline records stay sealed for now.',
              },
            ].map((item) => (
              <article key={item.title} className="archive-locked-card">
                <div className="archive-locked-card-top">
                  <PixelLock size={18} />
                  <span>LOCKED</span>
                </div>
                <h5>{item.title}</h5>
                <p>{item.note}</p>
              </article>
            ))}
          </div>
        </section>
      ) : (
        /* Completed Chapter Sections (01–03) */
        <div className="organizer-groups-stack archive-sections-stack">
          {/* 1. Organizers & Team Members */}
          <section
            id={`chapter-${chapter.id}-organizers`}
            className="organizer-group-block"
          >
            <header className="organizer-group-header">
              <h4 className="organizer-group-title">
                <PixelStar size={20} />
                <span>Organizers &amp; Team Members</span>
              </h4>
              <span className="organizer-group-badge">
                {chapter.organizers.length > 0
                  ? `${chapter.organizers.length} RECORDED`
                  : 'PENDING ARCHIVE'}
              </span>
            </header>

            {chapter.organizers.length > 0 ? (
              <div className="organizers-grid">
                {chapter.organizers.map((member) => (
                  <article key={member.id} className="organizer-card">
                    {member.photo ? (
                      <div className="pixel-portrait-frame pixel-portrait-frame--sm">
                        <img
                          src={member.photo}
                          alt={`${member.name} - ${member.role}`}
                          className="pixel-portrait-img"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div
                        className="pixel-portrait-frame pixel-portrait-frame--sm archive-avatar-fallback"
                        aria-hidden="true"
                      >
                        <PixelStar size={24} />
                      </div>
                    )}
                    <div className="organizer-info">
                      <h5 className="organizer-name">{member.name}</h5>
                      <p className="organizer-designation">{member.role}</p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <EmptyArchiveBlock
                icon={<PixelStar size={24} />}
                label={`No ${chapter.year} Team Members Added Yet`}
                description={`Add the verified organizers and team members from the ${chapter.year} tenure to display their profiles here.`}
              />
            )}
          </section>

          {/* 2. Domain-Wise Team Structure */}
          <section
            id={`chapter-${chapter.id}-domains`}
            className="organizer-group-block"
          >
            <header className="organizer-group-header">
              <h4 className="organizer-group-title">
                <PowerUpIcon type={chapter.powerUp} size={20} />
                <span>Domain-Wise Team Structure</span>
              </h4>
              <span className="organizer-group-badge">
                {chapter.domains.length > 0
                  ? `${chapter.domains.length} DOMAINS`
                  : 'PENDING ARCHIVE'}
              </span>
            </header>

            {chapter.domains.length > 0 ? (
              <div className="archive-detail-grid">
                {chapter.domains.map((domain) => (
                  <article key={domain.id} className="archive-info-card">
                    <div className="archive-info-card-top">
                      <span>{domain.domainName}</span>
                      <span>{(domain.members || []).length} MEMBERS</span>
                    </div>
                    {domain.headName && (
                      <p className="archive-info-meta">
                        Lead: {domain.headName}
                      </p>
                    )}
                    {domain.members && domain.members.length > 0 && (
                      <ul className="archive-mini-list">
                        {domain.members.map((m) => (
                          <li key={m.id}>
                            <strong>{m.name}</strong> — {m.role}
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <EmptyArchiveBlock
                icon={<PowerUpIcon type={chapter.powerUp} size={24} />}
                label={`Domain Structure Placeholder (${chapter.year})`}
                description={`Once confirmed, the domain-wise hierarchy (Technical, Management, Outreach, Creative, etc.) for ${chapter.year} can be added here.`}
              />
            )}
          </section>

          {/* 3. Major Milestones & Achievements */}
          <section
            id={`chapter-${chapter.id}-milestones`}
            className="organizer-group-block"
          >
            <header className="organizer-group-header">
              <h4 className="organizer-group-title">
                <PixelTrophy size={20} />
                <span>Major Milestones &amp; Achievements</span>
              </h4>
              <span className="organizer-group-badge">
                {chapter.milestones.length > 0
                  ? `${chapter.milestones.length} MILESTONES`
                  : 'PENDING ARCHIVE'}
              </span>
            </header>

            {chapter.milestones.length > 0 ? (
              <div className="archive-detail-grid">
                {chapter.milestones.map((item) => (
                  <article key={item.id} className="archive-info-card">
                    <div className="archive-info-card-top">
                      <span>{item.title}</span>
                      {item.date && <span>{item.date}</span>}
                    </div>
                    <p className="archive-info-desc">{item.description}</p>
                  </article>
                ))}
              </div>
            ) : (
              <EmptyArchiveBlock
                icon={<PixelTrophy size={24} />}
                label={`No Milestones Recorded Yet (${chapter.year})`}
                description={`Key chapter wins, recognitions, and milestones achieved during ${chapter.year} will appear in this hall of fame once added.`}
              />
            )}
          </section>

          {/* 4. Events & Activities Conducted */}
          <section
            id={`chapter-${chapter.id}-events`}
            className="organizer-group-block"
          >
            <header className="organizer-group-header">
              <h4 className="organizer-group-title">
                <PixelFlag size={20} />
                <span>Events &amp; Activities Conducted</span>
              </h4>
              <span className="organizer-group-badge">
                {chapter.events.length > 0
                  ? `${chapter.events.length} EVENTS`
                  : 'PENDING ARCHIVE'}
              </span>
            </header>

            {chapter.events.length > 0 ? (
              <div className="archive-detail-grid">
                {chapter.events.map((ev) => (
                  <article key={ev.id} className="archive-info-card">
                    <div className="archive-info-card-top">
                      <span>{ev.title}</span>
                      {ev.date && <span>{ev.date}</span>}
                    </div>
                    {ev.category && (
                      <span className="organizer-track-pill">{ev.category}</span>
                    )}
                    <p className="archive-info-desc">{ev.description}</p>
                  </article>
                ))}
              </div>
            ) : (
              <EmptyArchiveBlock
                icon={<PixelFlag size={24} />}
                label={`No Events Listed Yet (${chapter.year})`}
                description={`Workshops, Study Jams, hackathons, and community meetups conducted during ${chapter.year} will be showcased here.`}
              />
            )}
          </section>

          {/* 5. Photo Gallery */}
          <section
            id={`chapter-${chapter.id}-gallery`}
            className="organizer-group-block"
          >
            <header className="organizer-group-header">
              <h4 className="organizer-group-title">
                <PixelCamera size={20} />
                <span>Photo Gallery</span>
              </h4>
              <span className="organizer-group-badge">
                {chapter.gallery.length > 0
                  ? `${chapter.gallery.length} PHOTOS`
                  : 'PENDING ARCHIVE'}
              </span>
            </header>

            {chapter.gallery.length > 0 ? (
              <div className="archive-gallery-grid">
                {chapter.gallery.map((photo) => (
                  <figure key={photo.id} className="archive-gallery-card">
                    <img
                      src={photo.src}
                      alt={photo.alt || photo.caption || `${chapter.year} memory`}
                      loading="lazy"
                    />
                    {(photo.caption || photo.date) && (
                      <figcaption>
                        <strong>{photo.caption}</strong>
                        {photo.date && <span>{photo.date}</span>}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            ) : (
              <EmptyArchiveBlock
                icon={<PixelCamera size={24} />}
                label={`Photo Gallery Empty (${chapter.year})`}
                description={`Verified event photographs and group memories from the ${chapter.year} tenure can be uploaded to this album.`}
                slotCount={4}
              />
            )}
          </section>

          {/* 6. Other Historical Notes */}
          <section
            id={`chapter-${chapter.id}-notes`}
            className="organizer-group-block"
          >
            <header className="organizer-group-header">
              <h4 className="organizer-group-title">
                <PixelScroll size={20} />
                <span>Historical Notes &amp; Highlights</span>
              </h4>
              <span className="organizer-group-badge">
                {chapter.notes.length > 0
                  ? `${chapter.notes.length} NOTES`
                  : 'PENDING ARCHIVE'}
              </span>
            </header>

            {chapter.notes.length > 0 ? (
              <div className="archive-notes-grid">
                {chapter.notes.map((note) => (
                  <article key={note.id} className="archive-info-card">
                    <span className="archive-note-label">{note.label}</span>
                    <p className="archive-info-desc">{note.value}</p>
                  </article>
                ))}
              </div>
            ) : (
              <EmptyArchiveBlock
                icon={<PixelScroll size={24} />}
                label={`Chapter Lore & Additional Notes (${chapter.year})`}
                description={`Space reserved for legacy highlights, faculty advisor mentions, partner notes, or reflections from ${chapter.year}.`}
                slotCount={2}
              />
            )}
          </section>
        </div>
      )}

      {/* Bottom Prev / Back / Next Navigation Bar */}
      <div className="level-bottom-bar archive-chapter-footer">
        <div className="archive-nav-pair">
          {prevChapter ? (
            <button
              type="button"
              className="archive-chapter-nav-btn"
              onClick={() => onSelectChapter(prevChapter)}
            >
              ◀ {prevChapter.levelCode} ({prevChapter.year})
            </button>
          ) : (
            <span className="archive-nav-placeholder">START OF ARCHIVE</span>
          )}
        </div>

        <button type="button" className="pipe-back-btn" onClick={onBack}>
          <PixelWarpPipe size={20} />
          <span>TIMELINE MAP</span>
        </button>

        <div className="archive-nav-pair">
          {nextChapter ? (
            <button
              type="button"
              className="archive-chapter-nav-btn"
              onClick={() => onSelectChapter(nextChapter)}
            >
              {nextChapter.levelCode} ({nextChapter.year}) ▶
            </button>
          ) : (
            <span className="archive-nav-placeholder">LATEST CHAPTER</span>
          )}
        </div>
      </div>
    </div>
  );
}
