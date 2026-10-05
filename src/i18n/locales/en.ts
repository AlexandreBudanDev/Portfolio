import type fr from './fr'

const en: typeof fr = {
  nav: {
    about: 'Profile',
    experience: 'Experience',
    work: 'Projects',
    skills: 'Skills',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
  },
  hero: {
    eyebrow: 'Full-stack · Tech lead · Lyon',
    role: 'Full-stack developer',
    intro:
      'Full-stack engineer and tech lead. I align product vision with delivery, with a strong interest in market mechanics and quantitative systems.',
    primary: 'View experience',
    secondary: 'Get in touch',
    open: 'Open',
    closed: 'Closed',
    chart: 'Index · base 100 · illustrative data',
  },
  about: {
    label: 'Profile',
    text: 'Full-stack engineer and tech lead with solid experience aligning product vision and delivery. Passionate about market mechanics and quantitative systems, I want to put my engineering background to work in FinTech.',
    facts: {
      location: { label: 'Location', value: 'Lyon area, France' },
      role: { label: 'Current role', value: 'Technical lead — Azygo' },
      education: {
        label: 'Education',
        value: 'Master’s degree, Full-Stack Development Expert, Ynov Lyon (expected 2027, RNCP level 7)',
      },
      languages: { label: 'Languages', value: 'French (native) · English (professional, B2 / C1)' },
      focus: { label: 'Heading', value: 'FinTech, markets, quantitative systems' },
      offMarket: { label: 'Off-market', value: 'Running, climbing, tennis, piano' },
    },
  },
  experience: {
    label: 'Track record',
    title: 'Experience',
    azygo: {
      role: 'Technical lead and full-stack developer',
      period: 'Nov 2025 — Present',
      place: 'Lyon, France',
      b1: {
        label: 'Project governance',
        text: 'Led the creative and product initiative, coordinating cross-functional work on the brand identity redesign and the development of a custom CRM.',
      },
      b2: {
        label: 'Product design and UI/UX',
        text: 'Designed end-to-end user journeys and interactive prototypes in Figma, balancing user experience with technical constraints.',
      },
      b3: {
        label: 'Full-stack development',
        text: 'Built responsive web interfaces with Vue.js and scalable backend APIs with Laravel, running on containerised Docker environments.',
      },
    },
    ucly: {
      role: 'Technical project lead and software engineer',
      period: 'Work-study',
      place: 'Lyon, France',
      b1: {
        label: 'Project leadership',
        text: 'Led the end-to-end integration and rollout of the central interoperability bridge between the institution’s ERP and the Moodle LMS platform.',
      },
      b2: {
        label: 'Data engineering and PL/SQL',
        text: 'Developed and optimised complex stored procedures, triggers and relational schemas in Oracle PL/SQL to guarantee reliable data synchronisation.',
      },
      b3: {
        label: 'Symfony and backend development',
        text: 'Designed and maintained several educational web applications with Symfony (PHP), integrating internal services and containerising environments with Docker.',
      },
    },
  },
  work: {
    label: 'Portfolio',
    title: 'Projects',
    open: 'View repository',
    drag: 'Drag',
    previous: 'Previous project',
    next: 'Next project',
    professional: 'Professional project',
  },
  projects: {
    pea: {
      category: 'Quantitative finance',
      description:
        'Asset allocation and decision-support engine for a French PEA account: core / satellite management, multi-period walk-forward calibration and smart rebalancing of deposits.',
    },
    nexus: {
      category: 'Desktop app',
      description:
        'Widget-based desktop dashboard (calendar, mail, memos, to-dos, AI assistant), built with Tauri and Vue.',
    },
    azygo: {
      category: 'Product · CRM',
      description:
        'Custom CRM and brand identity redesign: user journeys, Figma prototypes, Vue.js interfaces and Laravel APIs.',
    },
  },
  skills: {
    label: 'Allocation',
    title: 'Skills',
    fullstack: 'Full-stack engineering and APIs',
    database: 'Databases and architecture',
    data: 'Data and automation',
    delivery: 'Project leadership',
    product: 'Product-tech alignment',
    problem: 'Problem solving',
    groups: { front: 'Front-end', back: 'Back-end', data: 'Data', tools: 'Tools' },
  },
  contact: {
    label: 'Contact',
    title: 'Let’s talk about your next project.',
    cta: 'Send an email',
    note: 'Open to FinTech opportunities and full-stack projects.',
  },
  footer: { localTime: 'Lyon', backToTop: 'Back to top' },
}

export default en
