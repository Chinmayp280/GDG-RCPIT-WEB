import React from 'react';
import {
  PixelCoin,
  PixelFlag,
  PixelLock,
  PowerUpIcon,
} from './PixelArt';

export function TenureTimeline({
  chapters,
  activeChapterId,
  onSelectChapter,
}) {
  const completedCount = chapters.filter((c) => c.status === 'completed').length;
  const progressPercent =
    chapters.length > 1
      ? Math.round(((completedCount - 1) / (chapters.length - 1)) * 100)
      : 0;

  return (
    <div
      id="timeline"
      className="archive-timeline"
      role="region"
      aria-label="GDG Tenure Journey Timeline"
    >
      <div className="archive-timeline-header">
        <span className="archive-timeline-kicker">
          <PixelFlag size={18} />
          <span>WORLD MAP • INTERACTIVE JOURNEY</span>
        </span>
        <span className="archive-progress-pill">
          {completedCount} / {chapters.length} CHAPTERS UNLOCKED
        </span>
      </div>

      {/* Horizontal / Responsive Track */}
      <div className="archive-track-wrap">
        <div className="archive-track-line" aria-hidden="true">
          <div
            className="archive-track-fill"
            style={{ width: `${Math.max(0, Math.min(100, progressPercent))}%` }}
          />
        </div>

        <ol className="archive-nodes-list">
          {chapters.map((chapter) => {
            const isUpcoming = chapter.status === 'upcoming';
            const isActive = activeChapterId === chapter.id;

            return (
              <li key={chapter.id} className="archive-node-item">
                <button
                  type="button"
                  className={[
                    'archive-node-btn',
                    isActive ? 'is-active' : '',
                    isUpcoming ? 'is-upcoming' : 'is-completed',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={{ '--node-accent': chapter.accentColor }}
                  aria-current={isActive ? 'step' : undefined}
                  aria-label={`${chapter.levelCode}, ${chapter.worldCode}, ${chapter.year}, ${
                    isUpcoming ? 'Coming Soon' : 'Completed chapter'
                  }`}
                  onClick={() => onSelectChapter(chapter)}
                >
                  <span className="archive-node-coin" aria-hidden="true">
                    <PixelCoin size={20} />
                  </span>

                  <span className="archive-node-badge">
                    {chapter.levelCode}
                  </span>

                  <span className="archive-node-circle" aria-hidden="true">
                    {isUpcoming ? (
                      <PixelLock size={24} />
                    ) : (
                      <PowerUpIcon type={chapter.powerUp} size={26} />
                    )}
                  </span>

                  <span className="archive-node-year">{chapter.year}</span>
                  <span className="archive-node-chapter">
                    {chapter.worldCode}
                  </span>
                  <span
                    className={`archive-node-status ${
                      isUpcoming ? 'is-locked' : 'is-clear'
                    }`}
                  >
                    {isUpcoming ? 'COMING SOON' : 'CLEARED'}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
