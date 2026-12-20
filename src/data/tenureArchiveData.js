/**
 * Structured historical archive for GDG on Campus RCPIT tenures.
 *
 * IMPORTANT: No historical names, events, achievements, or photos are invented.
 * Populate each chapter's arrays below once official archive records are ready.
 * Empty arrays automatically render clearly identifiable placeholder states.
 */
export const TENURE_CHAPTERS = [
  {
    id: '2023-24',
    levelNumber: 1,
    levelCode: 'LEVEL 01',
    worldCode: 'CHAPTER 01',
    year: '2023–24',
    title: 'First Tenure Archive',
    subtitle: 'Chapter 01 • Foundation Era',
    biomeLabel: 'OVERWORLD ARCHIVE',
    accentColor: '#E52521',
    levelBg: 'linear-gradient(180deg, #1b1628 0%, #3a1a24 100%)',
    powerUp: 'mushroom',
    status: 'completed',
    statusLabel: 'STAGE CLEAR',
    overview:
      'Archive record for the 2023–24 academic year at GDG on Campus RCPIT. Official summary notes for this founding chapter can be added here.',
    // Populate with { id, name, role, photo? }
    organizers: [],
    // Populate with { id, domainName, headName?, members: [{ id, name, role, photo? }] }
    domains: [],
    // Populate with { id, title, date?, description }
    milestones: [],
    // Populate with { id, title, date?, category?, description }
    events: [],
    // Populate with { id, src, alt, caption?, date? }
    gallery: [],
    // Populate with { id, label, value } or short historical notes
    notes: [],
  },
  {
    id: '2024-25',
    levelNumber: 2,
    levelCode: 'LEVEL 02',
    worldCode: 'CHAPTER 02',
    year: '2024–25',
    title: 'Second Tenure Archive',
    subtitle: 'Chapter 02 • Expansion Era',
    biomeLabel: 'UNDERGROUND DEV CAVERN',
    accentColor: '#049CD8',
    levelBg: 'linear-gradient(180deg, #0f172a 0%, #163a5f 100%)',
    powerUp: 'fire-flower',
    status: 'completed',
    statusLabel: 'STAGE CLEAR',
    overview:
      'Archive record for the 2024–25 academic year at GDG on Campus RCPIT. Official summary notes for this chapter can be added here.',
    organizers: [],
    domains: [],
    milestones: [],
    events: [],
    gallery: [],
    notes: [],
  },
  {
    id: '2025-26',
    levelNumber: 3,
    levelCode: 'LEVEL 03',
    worldCode: 'CHAPTER 03',
    year: '2025–26',
    title: 'Third Tenure Archive',
    subtitle: 'Chapter 03 • Momentum Era',
    biomeLabel: 'SKYBRIDGE SUMMIT',
    accentColor: '#43B047',
    levelBg: 'linear-gradient(180deg, #10261c 0%, #17452e 100%)',
    powerUp: 'star',
    status: 'completed',
    statusLabel: 'STAGE CLEAR',
    overview:
      'Archive record for the 2025–26 academic year at GDG on Campus RCPIT. Official summary notes for this chapter can be added here.',
    organizers: [],
    domains: [],
    milestones: [],
    events: [],
    gallery: [],
    notes: [],
  },
  {
    id: '2026-27',
    levelNumber: 4,
    levelCode: 'LEVEL 04',
    worldCode: 'CHAPTER 04',
    year: '2026–27',
    title: 'The Next Adventure',
    subtitle: 'Chapter 04 • Upcoming Tenure',
    biomeLabel: 'MYSTERY CASTLE GATE',
    accentColor: '#FBD000',
    levelBg: 'linear-gradient(180deg, #1e1338 0%, #34215a 100%)',
    powerUp: 'feather',
    status: 'upcoming',
    statusLabel: 'COMING SOON',
    overview:
      'A new tenure world is loading! Team roster, achievements, events, and photo archives for 2026–27 remain locked until official release.',
    organizers: [],
    domains: [],
    milestones: [],
    events: [],
    gallery: [],
    notes: [],
  },
];

export function getCompletedChaptersCount(chapters = TENURE_CHAPTERS) {
  return chapters.filter((chapter) => chapter.status === 'completed').length;
}
