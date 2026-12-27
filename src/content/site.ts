// Identity and structured data. The matching texts live in src/i18n/locales.

export const site = {
  name: 'Alexandre Budan',
  /** Public address, also written in index.html, robots.txt and sitemap.xml */
  url: 'https://alexandrebudan.dev',
  initials: 'AB',
  /** Exchange-style symbol used by the chart and the preloader */
  ticker: 'ABUD',
  email: 'alexandrebudan@outlook.com',
  timeZone: 'Europe/Paris',
  socials: [
    { label: 'GitHub', href: 'https://github.com/AlexandreBudan' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alexandre-budan/' },
  ],
} as const

/** "Currently working on" tiles of the hero */
export const statuses = [{ id: 'dev' }, { id: 'finance' }, { id: 'other' }] as const

export interface Experience {
  /** Key of the translated texts under `experience.<id>` */
  id: 'azygo' | 'ucly'
  company: string
  /** Keys of the translated bullets, in display order */
  bullets: readonly ('b1' | 'b2' | 'b3' | 'b4')[]
  stack: string[]
}

export const experiences: Experience[] = [
  { id: 'azygo', company: 'Azygo', bullets: ['b1', 'b2', 'b3', 'b4'], stack: ['Vue.js', 'Laravel', 'Docker', 'Figma'] },
  {
    id: 'ucly',
    company: 'UCLy',
    bullets: ['b1', 'b2', 'b3'],
    stack: ['Symfony', 'PHP', 'Oracle PL/SQL', 'Moodle', 'Docker', 'Git'],
  },
]

export interface Project {
  /** Key of the translated texts under `projects.<id>` */
  id: 'novapulse' | 'pea' | 'journal' | 'bot' | 'vps1' | 'nexus' | 'azygo'
  /** Short exchange-style symbol shown in the holdings table */
  ticker: string
  title: string
  kind: 'academic' | 'personal' | 'professional'
  status: 'in_progress' | 'active'
  stack: string[]
  /** Public repository, when there is one */
  href?: string
  /** Screenshots (16:9), captioned by the `projects.<id>.<caption>` texts. Files are relative to `public/`. */
  visuals: readonly Visual[]
}

export interface Visual {
  file: string
  caption: 'v1' | 'v2'
}

export const projects: Project[] = [
  {
    id: 'novapulse',
    ticker: 'NVP',
    title: 'NovaPulse',
    kind: 'academic',
    status: 'in_progress',
    stack: ['Symfony 7.4', 'API Platform', 'Vue 3', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
    visuals: [
      { file: 'projects/novapulse-1.webp', caption: 'v1' },
      { file: 'projects/novapulse-2.webp', caption: 'v2' },
    ],
  },
  {
    id: 'pea',
    ticker: 'PEA',
    title: 'PEA Engine',
    kind: 'personal',
    status: 'active',
    stack: ['Python', 'pandas', 'NumPy', 'Docker'],
    href: 'https://github.com/AlexandreBudanDev/PEA-management',
    visuals: [
      { file: 'projects/pea-1.webp', caption: 'v1' },
      { file: 'projects/pea-2.webp', caption: 'v2' },
    ],
  },
  {
    id: 'journal',
    ticker: 'TRJ',
    title: 'Journal de trading',
    kind: 'personal',
    status: 'in_progress',
    stack: ['Nuxt 4', 'Fastify 5', 'PostgreSQL', 'Drizzle', 'Docker', 'Caddy'],
    href: 'https://github.com/AlexandreBudanDev/journal-trading',
    visuals: [
      { file: 'projects/journal-1.webp', caption: 'v1' },
      { file: 'projects/journal-2.webp', caption: 'v2' },
    ],
  },
  {
    id: 'bot',
    ticker: 'BOT',
    title: 'Bot Trading News',
    kind: 'personal',
    status: 'in_progress',
    stack: ['TypeScript', 'Node.js', 'discord.js', 'Zod', 'Docker'],
    href: 'https://github.com/AlexandreBudan/bot-trading-news',
    visuals: [
      { file: 'projects/bot-1.webp', caption: 'v1' },
      { file: 'projects/bot-2.webp', caption: 'v2' },
    ],
  },
  {
    id: 'vps1',
    ticker: 'VPS',
    title: 'infra-vps1',
    kind: 'personal',
    status: 'in_progress',
    stack: ['Debian', 'Docker', 'Caddy', 'OpenTofu', 'Bash'],
    visuals: [
      { file: 'projects/vps1-1.webp', caption: 'v1' },
      { file: 'projects/vps1-2.webp', caption: 'v2' },
    ],
  },
  {
    id: 'nexus',
    ticker: 'NXS',
    title: 'Nexus Desk',
    kind: 'personal',
    status: 'in_progress',
    stack: ['Tauri', 'Vue 3', 'TypeScript', 'Pinia'],
    href: 'https://github.com/AlexandreBudanDev/nexus-desk',
    visuals: [
      { file: 'projects/nexus-1.webp', caption: 'v1' },
      { file: 'projects/nexus-2.webp', caption: 'v2' },
    ],
  },
  {
    id: 'azygo',
    ticker: 'AZG',
    title: 'Azygo CRM',
    kind: 'professional',
    status: 'in_progress',
    stack: ['Vue.js', 'Laravel', 'Docker', 'Figma'],
    visuals: [
      { file: 'projects/azygo-1.webp', caption: 'v1' },
      { file: 'projects/azygo-2.webp', caption: 'v2' },
    ],
  },
]

/** Entries of the quick-actions menu. Files are relative to `public/`. */
export const quickActions = [
  { id: 'cvFr', file: 'assets/CV-fr.pdf', download: 'CV-Alexandre-Budan-FR.pdf' },
  { id: 'cvEn', file: 'assets/CV-en.pdf', download: 'CV-Alexandre-Budan-EN.pdf' },
  { id: 'cvUsUk', file: 'assets/CV-us_uk.pdf', download: 'CV-Alexandre-Budan-US-UK.pdf' },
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
