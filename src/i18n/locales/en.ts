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
    status: 'Status',
    statuses: {
      in_progress: 'In progress',
      active: 'Active',
    },
    stack: 'Stack',
    code: 'Source code',
    academic: 'RNCP 7 project',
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
    novapulse: {
      category: 'FinTech · SaaS · RNCP 7',
      description:
        'Multi-role SaaS wealth management platform (client, advisor, administrator), built as an RNCP level 7 final-year project.',
      context:
        'A final-year project answering a full specification for a wealth management firm (8 advisors, 450 clients, €85M AUM) looking to replace Excel spreadsheets with a secure, auditable platform.',
      approach:
        'Multi-repository architecture separating a Symfony 7.4 / API Platform API (Domain, Application, Infrastructure, Exposition layers), asynchronous Messenger/Redis workers and a Vue 3 / TypeScript / ECharts interface. Domain rules forbid floating-point arithmetic (Money Value Object and bcmath) and keep external calls outside the HTTP request cycle.',
      outcome:
        'Project in progress — cross-cutting architecture, Docker environments and GitHub Actions CI are in place; MVP milestone set for 29 January 2027 and Go / No-Go v1.0 for 12 March 2027.',
      h1: 'Immutable transaction ledger and append-only audit log',
      h2: 'Strong authentication with Argon2id, mandatory TOTP, JWT and Symfony Voters',
      h3: 'Asynchronous Redis workers for market quotes, encrypted imports and emails',
    },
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
    journal: {
      category: 'FinTech · Full-stack',
      description:
        'Self-hosted personal trading journal (session plan, trades, review, R-multiple metrics) with a built-in MCP server for AI-assisted analysis.',
      context:
        'With no broker API available, following a trading plan rigorously and reviewing performance calls for a dedicated, fast and fully controlled tool.',
      approach:
        'TypeScript monorepo combining a Nuxt 4 front-end, a Fastify 5 API and PostgreSQL 16 (Drizzle), containerised with Docker behind Caddy. An integrated MCP server lets Claude read sessions and save structured feedback.',
      outcome:
        'Project in progress — already deployed on my personal infra-vps1 platform, with Vitest suites, market analysis views and a working MCP server.',
      h1: 'End-to-end workflow: session plan, executions, emotions and review',
      h2: 'Automatic R-multiple metrics, expectancy and statistics per setup',
      h3: 'Token-authenticated HTTP MCP server for AI-assisted trade reviews',
    },
    bot: {
      category: 'Markets · Automation',
      description:
        'Personal Discord bot that monitors market and macro news and sends priority alerts via direct message.',
      context:
        'Sorting news feeds manually before the market open takes time. This bot filters relevant headlines for the instruments I track.',
      approach:
        'Node.js 22 / TypeScript service using discord.js, rss-parser and Zod, containerised with Docker. Each alert is tagged with affected instruments (US100, FRA40, Gold…), pre-market context and a heuristic or API sentiment bias (not a trading signal).',
      outcome: 'Project in progress — running in Docker with automated tests.',
      h1: 'Configurable priority alerts per instrument and macro filter',
      h2: 'Pre-market tagging and bullish, bearish or neutral bias labels',
      h3: 'Strict configuration and feed validation powered by Zod',
    },
    vps1: {
      category: 'Infrastructure · DevOps',
      description:
        'Personal server platform (Debian 13) designed to self-host my applications securely, reproducibly and with off-site backups.',
      context:
        'Having a single foundation to host my personal projects (including journal-trading) without relying on costly managed platforms or compromising security.',
      approach:
        'Infrastructure provisioned with OpenTofu on an OVH VPS: private administration over Tailscale, hardening and CrowdSec, Caddy HTTPS edge proxy, Forgejo Git forge and encrypted off-site backups via restic to Scaleway Object Storage.',
      outcome: 'Project in progress — operational platform with a documented runbook and security model.',
      h1: 'Private administration over Tailscale with minimal public surface',
      h2: 'Active protection via CrowdSec and automated HTTPS with Caddy',
      h3: 'Encrypted off-site backups (restic + Scaleway Object Storage)',
    },
  },
  quick: {
    title: 'Quick actions',
    cvFr: { label: 'Download my CV (FR)', hint: 'PDF · French version' },
    cvEn: { label: 'Download my CV (EN)', hint: 'PDF · English version' },
    cvUsUk: { label: 'International CV', hint: 'PDF · US / UK format' },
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
