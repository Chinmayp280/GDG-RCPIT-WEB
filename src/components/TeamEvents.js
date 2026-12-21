import React, { useEffect, useRef, useState } from 'react';
import {
  core,
  domains,
  leads,
  members,
  organizers,
  quests,
} from '../data/teamEventsData';
import './TeamEvents.css';

const ICONS = new Set([
  'star',
  'coin',
  'block',
  'mushroom',
  'shell',
  'flower',
  'pipe',
]);

function PowerIcon({ name, className = '' }) {
  const icon = ICONS.has(name) ? name : 'star';
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${icon}`} />
    </svg>
  );
}

function PersonAvatar({ person }) {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  if (!person.photo || imageUnavailable) {
    return <PowerIcon name={person.icon} className="avatar-icon" />;
  }

  return (
    <img
      src={`${process.env.PUBLIC_URL || ''}/${person.photo}`}
      alt={person.name}
      loading="lazy"
      onError={() => setImageUnavailable(true)}
    />
  );
}

function TeamMemberCard({ person, rank, index, animate, onClick }) {
  const domain = domains.find((item) => item.id === person.domain);
  const isLead = rank === 'elite';
  const teamCount = isLead
    ? members.filter((member) => member.domain === person.domain).length
    : 0;
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;

    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty(
      '--tilt-x',
      `${(0.5 - (event.clientY - bounds.top) / bounds.height) * 12}deg`
    );
    card.style.setProperty(
      '--tilt-y',
      `${((event.clientX - bounds.left) / bounds.width - 0.5) * 12}deg`
    );
  };

  return (
    <button
      type="button"
      className={`member-card ${rank}${animate && !prefersReducedMotion ? ' card-enter' : ''}`}
      aria-label={
        isLead
          ? `View ${person.name} and ${teamCount} sub-members`
          : `View ${person.name}, ${person.role}`
      }
      style={{
        '--accent': domain?.color || '#fbd000',
        '--stagger': `${Math.min(index, 10) * 55}ms`,
      }}
      onClick={(event) => onClick(person, event.currentTarget)}
      onPointerMove={handlePointerMove}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty('--tilt-x', '0deg');
        event.currentTarget.style.setProperty('--tilt-y', '0deg');
      }}
    >
      <div className="card-meta">
        <span>
          {rank === 'legendary'
            ? '★ LEGENDARY'
            : isLead
              ? `◆ ${domain?.name?.toUpperCase() || 'DOMAIN'} LEAD`
              : '● CORE'}
        </span>
        <span>#{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="card-visual">
        <PersonAvatar person={person} />
        <span className="corner">
          {isLead
            ? `${teamCount} SUB-MEMBERS`
            : person.photo
              ? 'PROFILE'
              : 'DEMO'}
        </span>
      </div>
      <div className="card-info">
        <h3>{person.name}</h3>
        <p>
          {person.role}
          {domain ? ` · ${domain.name}` : ''}
        </p>
      </div>
      <div className="card-bottom">
        <span>
          {isLead ? `OPEN TEAM (${teamCount})` : person.power.toUpperCase()}
        </span>
        <span aria-hidden="true">↗</span>
      </div>
    </button>
  );
}

function TeamSection() {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [selectedLead, setSelectedLead] = useState(null);
  const [animationKey, setAnimationKey] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedPerson && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!selectedPerson && dialog.open) {
      dialog.close();
    }
  }, [selectedPerson]);

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const timer = window.setTimeout(() => setAnimationKey((key) => key + 1), 0);
    return () => window.clearTimeout(timer);
  }, []);

  const openProfile = (person, lead = null) => {
    setSelectedPerson(person);
    setSelectedLead(lead);
  };

  const closeProfile = () => {
    setSelectedPerson(null);
    setSelectedLead(null);
  };

  const groups = [
    {
      title: 'Legendary organizers',
      rank: 'legendary',
      dot: 'gold-dot',
      people: organizers,
      grid: 'organizer-grid',
    },
    {
      title: 'Core team',
      rank: 'core',
      dot: 'green-dot',
      people: core,
      grid: 'organizer-grid',
    },
    {
      title: 'Domain leads',
      rank: 'elite',
      dot: 'purple-dot',
      people: leads,
      grid: 'leads-grid',
    },
  ];

  const selectedDomain = domains.find(
    (domain) => domain.id === selectedLead?.domain
  );
  const domainMembers = selectedLead
    ? members.filter((member) => member.domain === selectedLead.domain)
    : [];
  const isViewingMember = selectedLead && selectedPerson !== selectedLead;

  return (
    <section
      id="team"
      className="section team tab-panel tab-enter"
      aria-labelledby="team-heading"
    >
      <header className="section-head">
        <div>
          <h2 id="team-heading">
            Meet the <em>players.</em>
          </h2>
        </div>
        <p>Tap any domain lead to open all sub-members with animations.</p>
      </header>

      {groups.map((group) => (
        <React.Fragment key={group.rank}>
          <div className="rank-title">
            <span className={`rank-dot ${group.dot}`} />
            <h3>{group.title}</h3>
          </div>
          <div className={`cards ${group.grid}`}>
            {group.people.map((person, index) => (
              <TeamMemberCard
                key={`${person.domain || person.role}-${person.name}`}
                person={person}
                rank={group.rank}
                index={index}
                animate={animationKey > 0}
                onClick={(clickedPerson) =>
                  openProfile(
                    clickedPerson,
                    group.rank === 'elite' ? clickedPerson : null
                  )
                }
              />
            ))}
          </div>
        </React.Fragment>
      ))}

      <dialog
        ref={dialogRef}
        className={`team-dialog${selectedLead ? ' team-wide' : ''}`}
        aria-labelledby="profile-name"
        onClose={closeProfile}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="close-dialog"
          aria-label="Close profile"
          onClick={() => dialogRef.current?.close()}
        >
          ×
        </button>
        {selectedPerson && (
          <div className="team-dialog-content">
            {isViewingMember && (
              <button
                type="button"
                className="team-back"
                onClick={() => setSelectedPerson(selectedLead)}
              >
                ← Back to {selectedLead.name}
              </button>
            )}
            <div className="profile-visual" style={{ '--accent': selectedDomain?.color || '#fbd000' }}>
              <PersonAvatar person={selectedPerson} />
            </div>
            <div className="profile-label mono">
              {selectedPerson.role.toUpperCase()} ·{' '}
              {selectedDomain?.name || selectedPerson.domain}
            </div>
            <h2 id="profile-name" className="profile-title">
              {selectedPerson.name}
            </h2>
            <div className="mono">POWER-UP: {selectedPerson.power}</div>
            <p className="profile-bio">{selectedPerson.bio}</p>

            {selectedLead && (
              <>
                <div className="team-roster-label mono">
                  ★ FULL TEAM ({domainMembers.length} MEMBERS)
                </div>
                <div className="mini-team-grid">
                  {domainMembers.map((member, index) => (
                    <button
                      type="button"
                      className="mini-card"
                      key={member.name}
                      style={{
                        '--accent': selectedDomain?.color,
                        '--stagger': `${Math.min(index, 12) * 55}ms`,
                      }}
                      onClick={() => setSelectedPerson(member)}
                    >
                      <div className="mini-card-photo">
                        <PersonAvatar person={member} />
                      </div>
                      <h4>{member.name}</h4>
                      <p>{member.role}</p>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}

function EventsSection() {
  return (
    <section
      id="events"
      className="section events tab-panel tab-enter"
      aria-labelledby="events-heading"
    >
      <header className="section-head">
        <div>
          <h2 id="events-heading">
            New <em>quests.</em>
          </h2>
        </div>
        <p>Sample event concepts for the next campus season. Dates to be announced.</p>
      </header>
      <div className="quest-grid">
        {quests.map((quest) => (
          <article className="quest" key={quest.id}>
            <PowerIcon name={quest.icon} />
            <div>
              <div className="quest-type">{quest.type.toUpperCase()}</div>
              <h3>{quest.title}</h3>
              <p>{quest.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export { EventsSection, TeamSection };
