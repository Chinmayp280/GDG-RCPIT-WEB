/**
 * Upcoming Events data for GDG on Campus RCPIT.
 *
 * IMPORTANT: Entries below are clearly identifiable SAMPLE placeholders covering
 * each category and registration status. Replace them with confirmed event details
 * before publishing.
 *
 * Optional live registration fields per event:
 * - registrationEndpoint: string (backend API POST URL, e.g. '/api/events/register')
 * - registrationUrl: string (official Google Form or external registration link)
 * - eventDate: string | null (ISO date-time like '2027-02-15T10:00:00+05:30' for live countdown)
 */

export const EVENT_CATEGORIES = [
  'All',
  'Workshops',
  'Hackathons',
  'Technical Sessions',
  'Webinars',
  'Coding Competitions',
  'Community Events',
];

export const YEAR_OF_STUDY_OPTIONS = [
  'First Year (FE)',
  'Second Year (SE)',
  'Third Year (TE)',
  'Final Year (BE)',
  'Other',
];

const PUBLIC = process.env.PUBLIC_URL || '';

export const UPCOMING_EVENTS = [
  {
    id: 'sample-hackathon',
    title: 'Sample Hackathon Event',
    shortDescription:
      'Placeholder entry for an upcoming campus hackathon. Replace with confirmed problem themes, tracks, and schedule.',
    fullDescription:
      'This is a sample event card demonstrating how a GDG on Campus RCPIT hackathon level appears. Replace this copy with the official event overview, round structure, and judging criteria once finalized.',
    category: 'Hackathons',
    mode: 'Offline',
    venue: 'Sample Venue — TBD',
    dateLabel: 'Date TBD (Sample)',
    timeLabel: 'Time TBD (Sample)',
    eventDate: null,
    registrationDeadline: 'Deadline TBD (Sample)',
    seatsLabel: 'Seats TBD (Sample)',
    status: 'Open',
    featured: true,
    isSample: true,
    banner: `${PUBLIC}/assets/gallery/buildathon.svg`,
    accentColor: '#E52521',
    powerUp: 'fire-flower',
    objectives: [
      'Placeholder objective 1 — add official hackathon goals here.',
      'Placeholder objective 2 — specify team collaboration expectations.',
      'Placeholder objective 3 — outline prototype demo goals.',
    ],
    learnings: [
      'Sample learning outcome: rapid prototyping and team workflow.',
      'Sample learning outcome: presenting technical demos to mentors.',
    ],
    eligibility: 'Placeholder — specify eligible years, branches, or team sizes.',
    registrationUrl: '',
    registrationEndpoint: '',
  },
  {
    id: 'sample-workshop',
    title: 'Sample Hands-On Workshop',
    shortDescription:
      'Placeholder entry for an interactive workshop. Update with confirmed tools, prerequisites, and lab details.',
    fullDescription:
      'This is a sample workshop entry showing the expanded details layout. Replace with the official workshop agenda, hands-on exercises, and instructor details once announced.',
    category: 'Workshops',
    mode: 'Offline',
    venue: 'Sample Lab — TBD',
    dateLabel: 'Date TBD (Sample)',
    timeLabel: 'Time TBD (Sample)',
    eventDate: null,
    registrationDeadline: 'Deadline TBD (Sample)',
    seatsLabel: 'Limited Seats (Sample)',
    status: 'Closing Soon',
    featured: false,
    isSample: true,
    banner: `${PUBLIC}/assets/gallery/code-coffee.svg`,
    accentColor: '#43B047',
    powerUp: 'one-up',
    objectives: [
      'Placeholder objective 1 — define the workshop core topic.',
      'Placeholder objective 2 — describe the guided project build.',
    ],
    learnings: [
      'Sample learning outcome: practical hands-on setup and workflow.',
      'Sample learning outcome: debugging and deploying a mini project.',
    ],
    eligibility: 'Placeholder — add laptop or prerequisite requirements.',
    registrationUrl: '',
    registrationEndpoint: '',
  },
  {
    id: 'sample-tech-session',
    title: 'Sample Technical Session',
    shortDescription:
      'Placeholder entry for a speaker-led technical session. Update with official topic, speaker, and hall information.',
    fullDescription:
      'This is a sample technical session entry. Add the official talk abstract, speaker profile, Q&A format, and resources once the session is confirmed.',
    category: 'Technical Sessions',
    mode: 'Offline',
    venue: 'Sample Seminar Hall — TBD',
    dateLabel: 'Date TBD (Sample)',
    timeLabel: 'Time TBD (Sample)',
    eventDate: null,
    registrationDeadline: 'Deadline TBD (Sample)',
    seatsLabel: 'Open Seats (Sample)',
    status: 'Open',
    featured: false,
    isSample: true,
    banner: `${PUBLIC}/assets/gallery/design-powerup.svg`,
    accentColor: '#049CD8',
    powerUp: 'mushroom',
    objectives: [
      'Placeholder objective 1 — highlight the technical domain covered.',
      'Placeholder objective 2 — outline key takeaways and Q&A.',
    ],
    learnings: [
      'Sample learning outcome: core architectural concepts.',
      'Sample learning outcome: real-world developer practices.',
    ],
    eligibility: 'Placeholder — specify target audience or branch.',
    registrationUrl: '',
    registrationEndpoint: '',
  },
  {
    id: 'sample-webinar',
    title: 'Sample Online Webinar',
    shortDescription:
      'Placeholder entry for an online webinar. Replace with confirmed streaming platform, date, and speaker details.',
    fullDescription:
      'This is a sample online webinar card. Replace with official join instructions, session breakdown, and speaker bio when published.',
    category: 'Webinars',
    mode: 'Online',
    venue: 'Online Platform — TBD (Sample)',
    dateLabel: 'Date TBD (Sample)',
    timeLabel: 'Time TBD (Sample)',
    eventDate: null,
    registrationDeadline: 'Deadline TBD (Sample)',
    seatsLabel: 'Capacity Reached (Sample)',
    status: 'Full',
    featured: false,
    isSample: true,
    banner: `${PUBLIC}/assets/gallery/reel-highlight.svg`,
    accentColor: '#7C3AED',
    powerUp: 'feather',
    objectives: [
      'Placeholder objective 1 — list online session topics.',
      'Placeholder objective 2 — include live Q&A or demo details.',
    ],
    learnings: [
      'Sample learning outcome: exploring tools from anywhere.',
      'Sample learning outcome: community Q&A insights.',
    ],
    eligibility: 'Placeholder — specify participant eligibility.',
    registrationUrl: '',
    registrationEndpoint: '',
  },
  {
    id: 'sample-coding-comp',
    title: 'Sample Coding Competition',
    shortDescription:
      'Placeholder entry for a coding contest. Update with official rounds, rules, and platform details.',
    fullDescription:
      'This is a sample coding competition card demonstrating the Open status and contest overview layout. Replace with verified problem formats and rules once scheduled.',
    category: 'Coding Competitions',
    mode: 'Online',
    venue: 'Contest Platform — TBD (Sample)',
    dateLabel: 'Date TBD (Sample)',
    timeLabel: 'Time TBD (Sample)',
    eventDate: null,
    registrationDeadline: 'Deadline TBD (Sample)',
    seatsLabel: 'Seats TBD (Sample)',
    status: 'Open',
    featured: false,
    isSample: true,
    banner: `${PUBLIC}/assets/gallery/buildathon.svg`,
    accentColor: '#D97706',
    powerUp: 'coin',
    objectives: [
      'Placeholder objective 1 — specify contest format and duration.',
      'Placeholder objective 2 — add leaderboard or evaluation notes.',
    ],
    learnings: [
      'Sample learning outcome: algorithmic problem solving under time limits.',
      'Sample learning outcome: clean and efficient code practices.',
    ],
    eligibility: 'Placeholder — specify allowed languages and team rules.',
    registrationUrl: '',
    registrationEndpoint: '',
  },
  {
    id: 'sample-community-event',
    title: 'Sample Community Meetup',
    shortDescription:
      'Placeholder entry for a community event. Demonstrates the Closed registration state until official details are set.',
    fullDescription:
      'This is a sample community event entry demonstrating how a closed event appears in the carousel and detail modal. Replace with real meetup information once scheduled.',
    category: 'Community Events',
    mode: 'Offline',
    venue: 'Campus Venue — TBD (Sample)',
    dateLabel: 'Date TBD (Sample)',
    timeLabel: 'Time TBD (Sample)',
    eventDate: null,
    registrationDeadline: 'Closed (Sample)',
    seatsLabel: 'Closed (Sample)',
    status: 'Closed',
    featured: false,
    isSample: true,
    banner: `${PUBLIC}/assets/gallery/reel-highlight.svg`,
    accentColor: '#4285F4',
    powerUp: 'star',
    objectives: [
      'Placeholder objective 1 — describe networking or showcase goals.',
      'Placeholder objective 2 — add community activity details.',
    ],
    learnings: [
      'Sample learning outcome: connecting with fellow campus builders.',
      'Sample learning outcome: sharing ideas across domains.',
    ],
    eligibility: 'Placeholder — add official community guidelines.',
    registrationUrl: '',
    registrationEndpoint: '',
  },
];

export function isRegistrationAvailable(status) {
  return status === 'Open' || status === 'Closing Soon';
}

export function getStatusMeta(status) {
  switch (status) {
    case 'Open':
      return { badge: 'REGISTRATION OPEN', className: 'is-open' };
    case 'Closing Soon':
      return { badge: 'CLOSING SOON', className: 'is-closing' };
    case 'Full':
      return { badge: 'EVENT FULL', className: 'is-full' };
    case 'Closed':
    default:
      return { badge: 'ADVENTURE CLOSED', className: 'is-closed' };
  }
}

export function formatCountdown(isoDate, nowMs = Date.now()) {
  if (!isoDate) return null;
  const targetMs = Date.parse(isoDate);
  if (Number.isNaN(targetMs)) return null;

  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) {
    return { expired: true, label: 'EVENT STARTED' };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    expired: false,
    label: `${days}d ${String(hours).padStart(2, '0')}h ${String(
      minutes
    ).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`,
  };
}
