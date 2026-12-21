export const domains = [
  {
    id: 'technical',
    name: 'Technical',
    icon: 'block',
    color: '#5c94fc',
    power: 'Build mode',
    count: 8,
    description: 'Code, experiment and turn ideas into real products.',
  },
  {
    id: 'creative',
    name: 'Creative',
    icon: 'flower',
    color: '#ff4b47',
    power: 'Design mode',
    count: 4,
    description:
      'Craft the visuals, stories and experiences that bring the community to life.',
  },
  {
    id: 'management',
    name: 'Management',
    icon: 'shell',
    color: '#43b047',
    power: 'Team mode',
    count: 8,
    description: 'Make events run smoothly and turn plans into action.',
  },
  {
    id: 'outreach',
    name: 'Outreach',
    icon: 'coin',
    color: '#fbd000',
    power: 'Connect mode',
    count: 5,
    description:
      'Build connections and help more students discover the community.',
  },
];

export const organizers = [
  {
    name: 'Organizer 01',
    role: 'GDG Organizer',
    domain: 'Leadership',
    icon: 'star',
    power: 'World builder',
    bio: 'Replace with the official organizer’s bio and achievements.',
    photo: 'assets/team/org-01.svg',
  },
  {
    name: 'Co-organizer 01',
    role: 'Co-organizer',
    domain: 'Leadership',
    icon: 'coin',
    power: 'Team catalyst',
    bio: 'Replace with the co-organizer’s bio and achievements.',
    photo: 'assets/team/org-02.svg',
  },
  {
    name: 'Co-organizer 02',
    role: 'Co-organizer',
    domain: 'Leadership',
    icon: 'mushroom',
    power: 'Quest guide',
    bio: 'Replace with the second co-organizer’s bio and achievements.',
    photo: 'assets/team/org-03.svg',
  },
];

export const core = [
  {
    name: 'Core member 01',
    role: 'Core team',
    domain: 'Core',
    icon: 'block',
    power: 'Power player',
    bio: 'Replace with core team member 01 bio and achievements.',
    photo: 'assets/team/core-01.svg',
  },
  {
    name: 'Core member 02',
    role: 'Core team',
    domain: 'Core',
    icon: 'flower',
    power: 'Pixel crafter',
    bio: 'Replace with core team member 02 bio and achievements.',
    photo: 'assets/team/core-02.svg',
  },
  {
    name: 'Core member 03',
    role: 'Core team',
    domain: 'Core',
    icon: 'shell',
    power: 'Stage runner',
    bio: 'Replace with core team member 03 bio and achievements.',
    photo: 'assets/team/core-03.svg',
  },
];

export const leads = domains.map((domain) => ({
  name: `${domain.name} lead`,
  role: 'Domain lead',
  domain: domain.id,
  icon: domain.icon,
  power: domain.power,
  bio: `Placeholder for the ${domain.name.toLowerCase()} domain lead. ${domain.description}`,
  photo: `assets/team/lead-${domain.id}.svg`,
}));

export const members = domains.flatMap((domain) =>
  Array.from({ length: domain.count }, (_, index) => {
    const number = index + 1;
    const memberNumber = String(number).padStart(2, '0');
    return {
      name: `${domain.name} member ${memberNumber}`,
      role: 'Sub-member',
      domain: domain.id,
      icon: domain.icon,
      power: domain.power,
      bio: `Placeholder profile for ${domain.name.toLowerCase()} sub-member ${memberNumber}.`,
      photo: `assets/team/${domain.id}-${memberNumber}.svg`,
    };
  })
);

export const quests = [
  {
    id: '01',
    title: 'Code & Coffee',
    type: 'Workshop',
    icon: 'mushroom',
    description: 'A beginner-friendly hands-on coding session.',
  },
  {
    id: '02',
    title: 'Build-a-thon',
    type: 'Hackathon',
    icon: 'block',
    description: 'Team up, prototype an idea and ship something cool.',
  },
  {
    id: '03',
    title: 'Design Power-Up',
    type: 'Creative session',
    icon: 'flower',
    description:
      'Explore visual design, UI and creative storytelling.',
  },
];
