// PLACEHOLDER CONTENT — everything in this file (and the matching texts in
// src/i18n/locales) is sample data. Replace it with the real thing.

export const site = {
  name: 'Alexandre Budan',
  firstName: 'Alexandre',
  lastName: 'Budan',
  initials: 'AB',
  email: 'hello@example.com',
  timeZone: 'Europe/Paris',
  socials: [
    { label: 'GitHub', href: 'https://github.com/AlexandreBudan' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Dribbble', href: '#' },
  ],
} as const

export interface Project {
  /** Key of the translated texts under `projects.<id>` */
  id: 'nebula' | 'atlas' | 'pulse' | 'orbit'
  title: string
  year: string
  stack: string[]
  /** Base hue (0–360) of the generated cover art */
  hue: number
  href: string
}

export const projects: Project[] = [
  { id: 'nebula', title: 'Nébula', year: '2026', stack: ['Vue 3', 'WebGL', 'GSAP'], hue: 258, href: '#' },
  { id: 'atlas', title: 'Atlas', year: '2025', stack: ['Nuxt', 'TypeScript', 'Tailwind'], hue: 190, href: '#' },
  { id: 'pulse', title: 'Pulse', year: '2025', stack: ['Vue 3', 'Pinia', 'D3'], hue: 78, href: '#' },
  { id: 'orbit', title: 'Orbit', year: '2024', stack: ['Vite', 'Three.js', 'Lenis'], hue: 330, href: '#' },
]

export const marquee = [
  'Vue 3',
  'TypeScript',
  'GSAP',
  'WebGL',
  'Motion design',
  'Tailwind CSS',
  'Design systems',
  'Creative coding',
]

export const stack = [
  { id: 'frontend', items: ['Vue 3', 'Nuxt', 'TypeScript', 'Pinia', 'Vite'] },
  { id: 'motion', items: ['GSAP', 'ScrollTrigger', 'Lenis', 'WebGL / GLSL', 'Three.js'] },
  { id: 'design', items: ['Figma', 'Design systems', 'Tailwind CSS', 'Typography'] },
  { id: 'tooling', items: ['Vitest', 'Playwright', 'Git', 'CI / CD'] },
] as const
