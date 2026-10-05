// Identity and structured data. The matching texts live in src/i18n/locales.

export const site = {
  name: 'Alexandre Budan',
  initials: 'AB',
  /** Exchange-style symbol used by the chart and the preloader */
  ticker: 'ABUD',
  email: 'alexandrebudan@outlook.com',
  timeZone: 'Europe/Paris',
  socials: [{ label: 'GitHub', href: 'https://github.com/AlexandreBudan' }],
} as const

/** "Currently working on" tiles of the hero. PLACEHOLDER: progress values are made up. */
export const statuses = [
  { id: 'dev', progress: 0.45 },
  { id: 'finance', progress: 0.3 },
  { id: 'other', progress: 0.6 },
] as const

export interface Experience {
  /** Key of the translated texts under `experience.<id>` */
  id: 'azygo' | 'ucly'
  company: string
  stack: string[]
}

export const experiences: Experience[] = [
  { id: 'azygo', company: 'Azygo', stack: ['Vue.js', 'Laravel', 'Docker', 'Figma'] },
  { id: 'ucly', company: 'UCLy', stack: ['Symfony', 'PHP', 'Oracle PL/SQL', 'Moodle', 'Docker', 'Git'] },
]

export interface Project {
  /** Key of the translated texts under `projects.<id>` */
  id: 'pea' | 'nexus' | 'azygo'
  /** Short exchange-style symbol shown in the holdings table */
  ticker: string
  title: string
  kind: 'personal' | 'professional'
  stack: string[]
  /** Public repository, when there is one */
  href?: string
}

export const projects: Project[] = [
  {
    id: 'pea',
    ticker: 'PEA',
    title: 'PEA Engine',
    kind: 'personal',
    stack: ['Python', 'pandas', 'NumPy', 'Docker'],
    href: 'https://github.com/AlexandreBudan/PEA-management',
  },
  {
    id: 'nexus',
    ticker: 'NXS',
    title: 'Nexus Desk',
    kind: 'personal',
    stack: ['Tauri', 'Vue 3', 'TypeScript', 'Pinia'],
    href: 'https://github.com/AlexandreBudan/nexus-desk',
  },
  { id: 'azygo', ticker: 'AZG', title: 'Azygo CRM', kind: 'professional', stack: ['Vue.js', 'Laravel', 'Docker', 'Figma'] },
]

/** Entries of the quick-actions menu. Files are relative to `public/`. */
export const quickActions = [
  { id: 'cv', file: 'assets/Version Française.pdf', download: 'CV-Alexandre-Budan.pdf' },
] as const

export const tape = [
  'Vue.js',
  'TypeScript',
  'Laravel',
  'Symfony',
  'PHP',
  'Python',
  'Oracle PL/SQL',
  'Docker',
  'Figma',
  'Git',
]

/** Skill levels as drawn on the CV (0–1), rendered as bars without figures. */
export const skills = [
  { id: 'fullstack', level: 0.9 },
  { id: 'database', level: 0.85 },
  { id: 'data', level: 0.8 },
  { id: 'delivery', level: 0.9 },
  { id: 'product', level: 0.8 },
  { id: 'problem', level: 0.85 },
] as const

export const stack = [
  { id: 'front', items: ['Vue.js', 'TypeScript', 'Pinia', 'Tailwind CSS', 'Tauri'] },
  { id: 'back', items: ['Laravel', 'Symfony', 'PHP', 'Python'] },
  { id: 'data', items: ['Oracle PL/SQL', 'pandas', 'NumPy'] },
  { id: 'tools', items: ['Docker', 'Git', 'Figma', 'Moodle'] },
] as const

/** Regular trading hours in each exchange's own time zone (holidays ignored). */
export const markets = [
  { code: 'PAR', timeZone: 'Europe/Paris', open: 9 * 60, close: 17 * 60 + 30 },
  { code: 'LON', timeZone: 'Europe/London', open: 8 * 60, close: 16 * 60 + 30 },
  { code: 'NYC', timeZone: 'America/New_York', open: 9 * 60 + 30, close: 16 * 60 },
  { code: 'TYO', timeZone: 'Asia/Tokyo', open: 9 * 60, close: 15 * 60 + 30 },
] as const
