import type fr from './fr'

const en: typeof fr = {
  nav: { about: 'About', work: 'Work', stack: 'Stack', contact: 'Contact', menu: 'Menu', close: 'Close' },
  hero: {
    eyebrow: 'Portfolio — 2026',
    role: 'Creative front-end developer',
    intro: 'I build lively, fast and carefully crafted interfaces where every interaction earns its place.',
    available: 'Available for new projects',
    scroll: 'Scroll',
  },
  about: {
    label: 'About',
    text: 'I turn ideas into memorable web experiences. Sitting between design and engineering, I care about motion, rhythm and detail so that every page makes you want to keep going.',
    p1: { title: 'Motion with meaning', body: 'An animation guides the eye, explains a state change or adds character. Never decoration for its own sake.' },
    p2: { title: 'Performance first', body: '60 frames per second, lightweight pages and smooth rendering, on mobile too.' },
    p3: { title: 'Accessible by default', body: 'Keyboard navigation, careful contrast and respect for reduced-motion preferences.' },
  },
  work: { label: 'Selected projects', title: 'Recent work', hint: 'Keep scrolling', view: 'View' },
  projects: {
    nebula: { category: 'Immersive experience', description: 'WebGL showcase site for a music studio, with a scene that reacts to sound.' },
    atlas: { category: 'Editorial platform', description: 'Statically rendered online magazine with page transitions and offline reading.' },
    pulse: { category: 'Dashboard', description: 'Real-time data visualisation with animated, interactive charts.' },
    orbit: { category: 'Launch site', description: 'Scroll-driven product page with a 3D model you can spin around.' },
  },
  stack: {
    label: 'Stack',
    title: 'Tools of choice',
    frontend: { title: 'Front-end', note: 'Solid, typed foundations.' },
    motion: { title: 'Motion', note: 'From smooth scrolling to shaders.' },
    design: { title: 'Design', note: 'From mockup to component.' },
    tooling: { title: 'Tooling', note: 'Test, ship, repeat.' },
  },
  contact: {
    label: 'Contact',
    title: 'Let’s work together',
    cta: 'Send an email',
    note: 'A project, an idea or just a question? My inbox is open.',
  },
  footer: { localTime: 'Local time', backToTop: 'Back to top', builtWith: 'Built with Vue, GSAP and a lot of coffee.' },
}

export default en
