import React from 'react';

export function OrganizerCard({ organizer }) {
  return (
    <article className="organizer-card">
      <div className="pixel-portrait-frame pixel-portrait-frame--sm">
        <img
          src={organizer.photo}
          alt={`${organizer.name} - ${organizer.designation}`}
          className="pixel-portrait-img"
          loading="lazy"
        />
      </div>

      <div className="organizer-info">
        <h4 className="organizer-name">{organizer.name}</h4>
        <p className="organizer-designation">{organizer.designation}</p>
        {organizer.track && (
          <span className="organizer-track-pill">{organizer.track}</span>
        )}
      </div>
    </article>
  );
}
