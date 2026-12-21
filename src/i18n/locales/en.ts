import type fr from './fr'

const en: typeof fr = {
  meta: {
    title: 'Alexandre Budan — Portfolio',
    description: 'Portfolio of Alexandre Budan — full-stack developer and technical lead in Lyon.',
  },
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
    status: {
      live: 'In progress',
      progress: 'Progress',
      dev: {
        label: 'Dev',
        title: 'RNCP level 7',
        detail: 'Final-year project',
        note: 'I am working towards an RNCP level 7 qualification, validated by a final-year project taken from design to production.',
      },
      finance: {
        label: 'Finance',
        title: 'Calculus · Strang',
        detail: '3 volumes · maths',
        note: 'I am rebuilding the mathematical foundations of quantitative finance by working through the three volumes of Gilbert Strang’s Calculus.',
      },
      other: {
        label: 'Other',
        title: 'TOEIC & TOEFL',
        detail: 'Exam preparation',
        note: 'I am preparing for the TOEIC and TOEFL to certify my professional and academic English.',
      },
    },
  },
  about: {
    label: 'Profile',
    text: 'Full-stack engineer and tech lead with solid experience aligning product vision and delivery. Passionate about market mechanics and quantitative systems, I want to put my engineering background to work in FinTech.',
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
    open: 'View project',
    previous: 'Previous project',
    next: 'Next project',
  },
  project: {
    back: 'Back to projects',
    type: 'Type',
    stack: 'Stack',
    code: 'Source code',
    personal: 'Personal project',
    professional: 'Professional project',
    repository: 'View repository',
    private: 'Private',
    context: 'Context',
    approach: 'Approach',
    outcome: 'Outcome',
    highlights: 'Highlights',
    visuals: 'Visuals',
    placeholder: 'Visual coming soon',
    next: 'Next project',
  },
  projects: {
    pea: {
      category: 'Quantitative finance',
      description:
        'Asset allocation and decision-support engine for a French PEA account: core / satellite management, multi-period walk-forward calibration and smart rebalancing of deposits.',
      context:
        'Running a PEA takes discipline: regular deposits, whole shares only and as few trades as possible. This engine applies a method rather than gut feeling.',
      approach:
        'The portfolio is split into two sleeves: a passive core that stays invested and a tactical satellite driven by interchangeable strategies. Parameters are calibrated by walk-forward optimisation over several horizons (1, 2, 3 and 5 years) to limit overfitting.',
      outcome:
        'Every day the engine analyses the market, updates the portfolio state and produces the list of orders to execute. Monthly deposits go first to the most underweight positions.',
      h1: 'Orders computed in whole shares, leftover cash carried over',
      h2: 'Modular strategies, registered in a central registry',
      h3: 'Atomic writes of the state and the order log',
    },
    nexus: {
      category: 'Desktop app',
      description:
        'Widget-based desktop dashboard (calendar, mail, memos, to-dos, AI assistant), built with Tauri and Vue.',
      context:
        'Calendar, mail, notes and to-dos live in separate apps. Nexus Desk brings them together in a single desktop dashboard.',
      approach:
        'A desktop application built with Tauri and Vue 3: each feature is an independent widget and state is managed with Pinia.',
      outcome: 'Project under development.',
      h1: 'Independent widgets: calendar, mail, memos, to-dos, AI assistant',
      h2: 'Customisable theme',
      h3: 'Starts automatically with the system',
    },
    azygo: {
      category: 'Product · CRM',
      description:
        'Custom CRM and brand identity redesign: user journeys, Figma prototypes, Vue.js interfaces and Laravel APIs.',
      context:
        'At Azygo I lead the creative and product initiative: the brand identity redesign and the development of a custom CRM.',
      approach:
        'User journeys and interactive prototypes are designed in Figma, then built as responsive Vue.js interfaces and Laravel APIs, on Docker environments.',
      outcome: 'Project in progress.',
      h1: 'Coordination of cross-functional work',
      h2: 'End-to-end user journey design',
      h3: 'Containerised environments with Docker',
    },
  },
  quick: {
    title: 'Quick actions',
    cv: { label: 'Download my CV', hint: 'PDF · French version' },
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
