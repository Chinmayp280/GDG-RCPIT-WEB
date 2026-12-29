import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

const data = window.GDG_DATA;
const ui = window.GDG_SECTION_UI;
const icons = new Set(["star", "coin", "block", "mushroom", "shell", "flower", "pipe"]);

function Icon({ name, className = "" }) {
  const icon = icons.has(name) ? name : "star";
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${icon}`} />
    </svg>
  );
}

function Avatar({ person }) {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  if (!person.photo || imageUnavailable) {
    return <Icon name={person.icon} className="avatar-icon" />;
  }

  return (
    <img
      src={person.photo}
      alt={person.name}
      loading="lazy"
      onError={() => setImageUnavailable(true)}
    />
  );
}

function MemberCard({ person, rank, index, animate }) {
  const domain = data.domains.find((item) => item.id === person.domain);
  const isLead = rank === "elite";
  const teamCount = isLead
    ? data.members.filter((member) => member.domain === person.domain).length
    : 0;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  function handlePointerMove(event) {
    if (reducedMotion || event.pointerType !== "mouse") return;

    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty(
      "--tilt-x",
      `${(0.5 - (event.clientY - bounds.top) / bounds.height) * 12}deg`,
    );
    card.style.setProperty(
      "--tilt-y",
      `${((event.clientX - bounds.left) / bounds.width - 0.5) * 12}deg`,
    );
  }

  function openCard(event) {
    if (isLead) ui.openTeamModal(person, event.currentTarget);
    else ui.openProfile(person, event.currentTarget);
  }

  return (
    <button
      type="button"
      className={`member-card ${rank}${animate && !reducedMotion ? " card-enter" : ""}`}
      aria-label={
        isLead
          ? `View ${person.name} and ${teamCount} sub-members`
          : `View ${person.name}, ${person.role}`
      }
      style={{
        "--accent": domain?.color || "#fbd000",
        "--stagger": `${Math.min(index, 10) * 55}ms`,
      }}
      onClick={openCard}
      onPointerMove={handlePointerMove}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--tilt-x", "0deg");
        event.currentTarget.style.setProperty("--tilt-y", "0deg");
      }}
    >
      <div className="card-meta">
        <span>
          {rank === "legendary"
            ? "★ LEGENDARY"
            : isLead
              ? `◆ ${domain?.name?.toUpperCase() || "DOMAIN"} LEAD`
              : "● CORE"}
        </span>
        <span>#{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="card-visual">
        <Avatar person={person} />
        <span className="corner">
          {isLead ? `${teamCount} SUB-MEMBERS` : person.photo ? "PROFILE" : "DEMO"}
        </span>
      </div>
      <div className="card-info">
        <h4>{person.name}</h4>
        <p>
          {person.role}
          {domain ? ` · ${domain.name}` : ""}
        </p>
      </div>
      <div className="card-bottom">
        <span>{isLead ? `OPEN TEAM (${teamCount})` : person.power.toUpperCase()}</span>
        <span>↗</span>
      </div>
    </button>
  );
}

function TeamSection() {
  const [animation, setAnimation] = useState(0);

  useEffect(() => {
    const animateTeam = () => setAnimation((current) => current + 1);
    window.addEventListener("gdg:team-enter", animateTeam);
    return () => window.removeEventListener("gdg:team-enter", animateTeam);
  }, []);

  const groups = [
    { title: "Legendary organizers", className: "gold-dot", people: data.organizers, rank: "legendary", grid: "organizer-grid" },
    { title: "Core team", className: "green-dot", people: data.core, rank: "core", grid: "organizer-grid" },
    { title: "Domain leads", className: "purple-dot", people: data.leads, rank: "elite", grid: "leads-grid" },
  ];

  return (
    <>
      <div className="section-head">
        <div>
          <h2>
            Meet the <em>players.</em>
          </h2>
        </div>
        <p>Tap any domain lead to open all sub-members with animations.</p>
      </div>
      {groups.map((group) => (
        <React.Fragment key={group.rank}>
          <div className="rank-title">
            <span className={`rank-dot ${group.className}`} />
            <h3>{group.title}</h3>
          </div>
          <div className={`cards ${group.grid}`}>
            {group.people.map((person, index) => (
              <MemberCard
                key={`${animation}-${person.domain || person.role}-${person.name}`}
                person={person}
                rank={group.rank}
                index={index}
                animate={animation}
              />
            ))}
          </div>
        </React.Fragment>
      ))}
    </>
  );
}

function EventSection() {
  return (
    <>
      <div className="section-head">
        <div>
          <h2>
            New <em>quests.</em>
          </h2>
        </div>
        <p>Sample event concepts for the next campus season. Dates to be announced.</p>
      </div>
      <div className="quest-grid">
        {data.quests.map((quest) => (
          <article className="quest" key={quest.id}>
            <Icon name={quest.icon} />
            <div>
              <div className="quest-type">{quest.type.toUpperCase()}</div>
              <h3>{quest.title}</h3>
              <p>{quest.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

createRoot(document.getElementById("team-react-root")).render(<TeamSection />);
createRoot(document.getElementById("events-react-root")).render(<EventSection />);
