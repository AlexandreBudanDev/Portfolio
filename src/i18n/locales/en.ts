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
      role: 'Co-founder and Chief Commercial Officer',
      period: 'Nov 2025 — Present',
      place: 'Lyon, France',
      b1: {
        label: 'Strategy and business model',
        text: 'Built the offering and pricing for schools and student associations, based on market and competitor analysis.',
      },
      b2: {
        label: 'Business development',
        text: 'Prospected campuses and student unions, led the negotiation through to the signed contract with a first pilot school, then structured the offering for partner businesses.',
      },
      b3: {
        label: 'Company creation and management',
        text: 'Leading the incorporation of the company I am founding with two partners: governance, contracts, GDPR compliance and administration. Supervising students working on the project.',
      },
      b4: {
        label: 'Product and development',
        text: 'Designed user journeys in Figma and contributed to building the CRM with Vue.js, Laravel and Docker.',
      },
    },
    ucly: {
      role: 'Full-stack developer (work-study)',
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
    openVisual: 'Open full size (new tab)',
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
      v1: 'Figma mockup — adviser dashboard, fictional data',
      v2: 'Figma mockup — client area, fictional data',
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
      v1: 'Daily analysis — sample portfolio, simulated prices',
      v2: 'Initial orders and monthly deposit — sample portfolio, simulated prices',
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
      v1: 'Dashboard in dark theme — sample data',
      v2: 'Widget layout editor, light theme',
    },
    azygo: {
      category: 'Start-up · Association CRM',
      description:
        'A turnkey tool for student unions: a web CRM to run the association and a mobile app for student life. As co-founder, I lead the commercial side.',
      context:
        'Azygo helps student associations manage their contacts, partners, events and tasks in one place. We are three co-founders; as Chief Commercial Officer, I am in charge of the offering, schools and partnerships.',
      approach:
        'Conversations with student unions and schools shape the offering and the product priorities. User journeys are designed in Figma, then built with Vue.js interfaces and Laravel APIs on Docker environments.',
      outcome:
        'Project in progress — contract signed with a first pilot school, mobile app released and company being incorporated.',
      h1: 'Offering and business model built for schools and associations',
      h2: 'Led the negotiation through to a signed contract with a first pilot school',
      h3: 'Modular CRM: contacts, partners, events, tasks and memberships',
      v1: 'Association tasks in Kanban view — fictional data',
      v2: 'CRM contacts — fictional data',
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
        'Project in progress — ready to be deployed on my personal server, with Vitest suites, market analysis views and a working MCP server.',
      h1: 'End-to-end workflow: session plan, executions, emotions and review',
      h2: 'Automatic R-multiple metrics, expectancy and statistics per setup',
      h3: 'Token-authenticated HTTP MCP server for AI-assisted trade reviews',
      v1: 'R-multiple statistics — demo data',
      v2: 'Trade review on the chart — demo data',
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
      v1: 'Alerts generated by the bot — local rendering',
      v2: 'The /briefing command — local rendering',
    },
    vps1: {
      category: 'Infrastructure · DevOps',
      description:
        'Personal server platform (Debian 13) designed to self-host my applications securely, reproducibly and with off-site backups.',
      context:
        'Having a single foundation to host my personal projects (including journal-trading) without relying on costly managed platforms or compromising security.',
      approach:
        'Every change goes through versioned code: idempotent scripts prepare the server, OpenTofu describes the cloud resources, applications run in Docker containers behind a shared reverse proxy, and backups are encrypted and stored off site.',
      outcome: 'Project in progress — operational platform with a documented runbook and security model.',
      h1: 'Administration over a private network with minimal public surface',
      h2: 'Automatic HTTPS and a single contract to plug in a new application',
      h3: 'Automated, encrypted off-site backups, restorable per application',
      v1: 'Platform architecture diagram',
      v2: 'Validating the OpenTofu and Caddy configurations',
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
  footer: { localTime: 'Lyon', backToTop: 'Back to top', legal: 'Legal notice' },
  legal: {
    title: 'Legal notice',
    back: 'Back to home',
    publisher: {
      title: 'Publisher',
      text: 'Personal website published by Alexandre Budan, Lyon (France), who is also its publication director.',
    },
    host: {
      title: 'Hosting provider',
      text: 'OVH SAS, 2 rue Kellermann, 59100 Roubaix, France. Phone: 1007 (from France).',
    },
    privacy: {
      title: 'Personal data',
      text: 'This site uses no cookies, no analytics and no third-party services. Your language choice is stored in your browser. To detect attacks and outages, the server keeps technical logs (IP address, requested page, browser). For any question or request about your data, write to the contact address.',
    },
    content: {
      title: 'Content',
      text: 'The texts, visuals and code of this site belong to their author unless stated otherwise. The prices and charts shown are decorative and are not investment advice.',
    },
  },
}

export default en
