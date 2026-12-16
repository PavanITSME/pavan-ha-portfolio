export const PERSONAL_INFO = {
  name: 'Pavan HA',
  initials: 'PH',
  role: 'MCA Student | Aspiring Software Developer',
  education: {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Chanakya University',
    year: '1st Year – Currently Pursuing',
  },
  email: 'pavanshoban4@gmail.com',
  copyright: 'PAVAN HA © 2026',
  tagline: 'Designed with curiosity. Built with code.',
};

export const HERO_TITLES = [
  'Aspiring Software Developer',
  'Creative Problem Solver',
  'Tech Enthusiast',
  'Lifelong Learner',
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend Development',
    description: 'Structuring interfaces, styling responsive layouts, and crafting interactive browser experiences.',
    skills: [
      {
        name: 'HTML',
        tag: 'Markup & Structure',
        summary: 'Semantic document architecture, accessible landmarks, and clean content hierarchy.',
      },
      {
        name: 'CSS',
        tag: 'Styling & Layout',
        summary: 'Responsive grids, modern flexbox layouts, custom theming, and subtle visual transitions.',
      },
      {
        name: 'JavaScript',
        tag: 'Web Interactivity',
        summary: 'Dynamic DOM behavior, client-side validation, state handling, and interactive UI logic.',
      },
    ],
  },
  {
    id: 'languages',
    label: 'Programming Languages',
    description: 'Building algorithmic thinking, core programming fundamentals, and problem-solving fluency.',
    skills: [
      {
        name: 'C++',
        tag: 'Core & Algorithms',
        summary: 'Foundational data structures, object-oriented programming concepts, and computational logic.',
      },
      {
        name: 'Python',
        tag: 'Scripting & Exploration',
        summary: 'Readable general-purpose programming, rapid prototyping, and exploring emerging tech domains.',
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'fyre',
    number: '01',
    title: 'FYRE',
    category: 'Social Media Application',
    description:
      'Fyre is a Gen Z-inspired social media application designed around modern digital interactions and social connectivity.',
    highlights: [
      'Centered on expressive, modern social connectivity and Gen Z interaction patterns.',
      'Designed as a sleek, forward-looking digital social experience.',
    ],
    techStack: [
      { label: 'Frontend Stack', status: 'Placeholder — To Be Confirmed' },
      { label: 'Backend & Auth', status: 'Placeholder — To Be Confirmed' },
      { label: 'Database', status: 'Placeholder — To Be Confirmed' },
    ],
    imageAlt: 'Futuristic dark glassmorphic interface concept preview for Fyre social media application',
    repoUrl: null,
    liveUrl: null,
    statusNote: 'Concept & active development showcase — live deployment and repository link will be shared once published.',
  },
  {
    id: 'brain-tumor-finder',
    number: '02',
    title: 'BRAIN TUMOR FINDER',
    category: 'Healthcare Technology / Academic Project',
    description:
      'A project focused on exploring brain tumor identification using medical imaging and technology.',
    highlights: [
      'Academic exploration intersecting medical imaging analysis and software technology.',
      'Built to study how computational workflows can assist diagnostic exploration.',
    ],
    techStack: [
      { label: 'Imaging Pipeline', status: 'Placeholder — To Be Confirmed' },
      { label: 'Model / Logic', status: 'Placeholder — To Be Confirmed' },
      { label: 'Application Layer', status: 'Placeholder — To Be Confirmed' },
    ],
    imageAlt: 'Holographic 3D medical imaging brain scan visualization in purple and obsidian',
    repoUrl: null,
    liveUrl: null,
    statusNote: 'Academic project showcase — repository and technical documentation will be linked when finalized.',
  },
];

export const JOURNEY_STEPS = [
  {
    index: '01',
    label: 'Academic Foundation',
    title: 'My MCA Journey',
    description:
      'Currently in my 1st Year of the Master of Computer Applications (MCA) program at Chanakya University, building a strong theoretical and practical computing foundation.',
  },
  {
    index: '02',
    label: 'Core Direction',
    title: 'Passion for Software Development',
    description:
      'Driven by curiosity about how modern software works under the hood and how thoughtful engineering turns abstract ideas into usable digital tools.',
  },
  {
    index: '03',
    label: 'Technical Craft',
    title: 'Learning Programming Languages',
    description:
      'Hands-on practice across HTML, CSS, JavaScript, C++, and Python — bridging expressive web interfaces with structured problem-solving.',
  },
  {
    index: '04',
    label: 'Applied Exploration',
    title: 'Building Creative Projects',
    description:
      'Exploring diverse problem spaces from Gen Z social connectivity with Fyre to healthcare technology concepts like Brain Tumor Finder.',
  },
  {
    index: '05',
    label: 'Growth Philosophy',
    title: 'Continuous Learning Mindset',
    description:
      'Every project is a chance to ask better questions, refine clean code habits, and keep evolving into a capable software developer.',
  },
];

export const SOCIAL_LINKS = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@PavanITSME',
    description: 'Code experiments, learning repositories, and upcoming builds.',
    href: 'https://github.com/PavanITSME',
    external: true,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Pavan HA',
    description: 'Academic milestones, developer network, and career updates.',
    href: 'https://www.linkedin.com/in/pavanha19?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    external: true,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@_pavan_19_atheist',
    description: 'Creative perspectives, everyday moments, and personal updates.',
    href: 'https://www.instagram.com/_pavan_19_atheist?cnvx=MTQwbmxjdmUyZ2d2eA==',
    external: true,
  },
  {
    id: 'email',
    name: 'Email',
    handle: 'pavanshoban4@gmail.com',
    description: 'Direct inbox for collaborations, opportunities, or a quick hello.',
    href: 'mailto:pavanshoban4@gmail.com',
    external: false,
  },
];
