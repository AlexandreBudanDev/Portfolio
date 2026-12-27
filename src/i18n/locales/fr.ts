export default {
  meta: {
    title: 'Alexandre Budan — Portfolio',
    description: 'Portfolio d’Alexandre Budan — développeur full-stack et lead technique à Lyon.',
  },
  nav: {
    about: 'Profil',
    experience: 'Parcours',
    work: 'Projets',
    skills: 'Compétences',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Fermer',
  },
  hero: {
    eyebrow: 'Full-stack · Lead technique · Lyon',
    role: 'Développeur full-stack',
    intro:
      'Ingénieur full-stack et lead technique. J’aligne vision produit et livraison, avec un intérêt marqué pour les mécanismes de marché et les systèmes quantitatifs.',
    primary: 'Voir le parcours',
    secondary: 'Me contacter',
    open: 'Ouvert',
    closed: 'Fermé',
    chart: 'Indice · base 100 · données illustratives',
    status: {
      live: 'En cours',
      dev: {
        label: 'Dev',
        title: 'Titre RNCP 7',
        detail: 'Projet de fin d’études',
        note: 'Je prépare un titre RNCP de niveau 7, validé par un projet de fin d’études mené de la conception à la mise en production.',
      },
      finance: {
        label: 'Finance',
        title: 'Calculus · Strang',
        detail: '3 volumes · maths',
        note: 'Je reprends les bases mathématiques de la finance quantitative en travaillant les trois volumes du Calculus de Gilbert Strang.',
      },
      other: {
        label: 'Autre',
        title: 'TOEIC & TOEFL',
        detail: 'Préparation aux examens',
        note: 'Je prépare le TOEIC et le TOEFL pour certifier mon niveau d’anglais professionnel et académique.',
      },
    },
  },
  about: {
    label: 'Profil',
    text: 'Ingénieur full-stack et lead technique, doté d’une solide expérience dans l’alignement entre vision produit et livraison. Passionné par les mécanismes de marché et les systèmes quantitatifs, je souhaite mettre mon parcours d’ingénieur au service de la FinTech.',
  },
  experience: {
    label: 'Track record',
    title: 'Parcours',
    azygo: {
      role: 'Cofondateur et directeur général commercial',
      period: 'Nov. 2025 — Aujourd’hui',
      place: 'Lyon, France',
      b1: {
        label: 'Stratégie et modèle économique',
        text: 'Construction de l’offre et des tarifs destinés aux écoles et aux associations étudiantes, à partir de l’analyse du marché et de la concurrence.',
      },
      b2: {
        label: 'Développement commercial',
        text: 'Prospection des campus et des BDE, pilotage de la négociation jusqu’à la signature du contrat avec une première école pilote, puis structuration de l’offre pour les commerces partenaires.',
      },
      b3: {
        label: 'Création et gestion d’entreprise',
        text: 'Pilotage de la création de la société que je fonde avec deux associés : gouvernance, contrats, conformité RGPD et organisation administrative. Encadrement d’étudiants sur le projet.',
      },
      b4: {
        label: 'Produit et développement',
        text: 'Conception des parcours dans Figma et contribution au développement du CRM avec Vue.js, Laravel et Docker.',
      },
    },
    ucly: {
      role: 'Développeur full-stack en alternance',
      period: 'Alternance',
      place: 'Lyon, France',
      b1: {
        label: 'Direction de projet',
        text: 'Direction de l’intégration et de la mise en œuvre de bout en bout du pont d’interopérabilité central entre l’ERP de l’établissement et la plateforme LMS Moodle.',
      },
      b2: {
        label: 'Ingénierie des données et PL/SQL',
        text: 'Développement et optimisation de procédures stockées complexes, de déclencheurs et de schémas relationnels en Oracle PL/SQL pour garantir une synchronisation fiable des données.',
      },
      b3: {
        label: 'Symfony et développement backend',
        text: 'Conception et maintenance de plusieurs applications web éducatives avec Symfony (PHP), en intégrant des services internes et en conteneurisant les environnements avec Docker.',
      },
    },
  },
  work: {
    label: 'Portefeuille',
    title: 'Projets',
    open: 'Voir le projet',
    previous: 'Projet précédent',
    next: 'Projet suivant',
  },
  project: {
    back: 'Retour aux projets',
    type: 'Type',
    status: 'Statut',
    statuses: {
      in_progress: 'En cours',
      active: 'Actif',
    },
    stack: 'Stack',
    code: 'Code source',
    academic: 'Projet RNCP 7',
    personal: 'Projet personnel',
    professional: 'Projet professionnel',
    repository: 'Voir le dépôt',
    private: 'Privé',
    context: 'Contexte',
    approach: 'Approche',
    outcome: 'Résultat',
    highlights: 'Points clés',
    visuals: 'Visuels',
    openVisual: 'Ouvrir en grand (nouvel onglet)',
    next: 'Projet suivant',
  },
  projects: {
    novapulse: {
      category: 'FinTech · SaaS · RNCP 7',
      description:
        'Plateforme SaaS de gestion de patrimoine multi-rôles (client, conseiller, administrateur), développée comme projet de fin d’études RNCP niveau 7.',
      context:
        'Projet de fin d’études répondant à un cahier des charges complet pour un cabinet de gestion de patrimoine (8 conseillers, 450 clients, 85 M€ d’encours) souhaitant remplacer ses classeurs Excel par une plateforme sécurisée et traçable.',
      approach:
        'Architecture multi-dépôts séparant une API Symfony 7.4 / API Platform (couches Domaine, Application, Infrastructure, Exposition), des workers asynchrones Messenger/Redis et une interface Vue 3 / TypeScript / ECharts. Les règles métier interdisent les flottants (Value Object Money et bcmath) et isolent tout appel externe hors du cycle HTTP.',
      outcome:
        'Projet en cours — architecture transverse, environnements Docker et CI GitHub Actions en place, jalon MVP fixé au 29 janvier 2027 et Go / No-Go v1.0 au 12 mars 2027.',
      h1: 'Registre de transactions immuable et journal d’audit en ajout seul',
      h2: 'Authentification forte Argon2id, TOTP obligatoire, JWT et Voters Symfony',
      h3: 'Workers asynchrones Redis pour cotations, imports chiffrés et e-mails',
      v1: 'Maquette Figma — accueil du conseiller, données fictives',
      v2: 'Maquette Figma — espace client, données fictives',
    },
    pea: {
      category: 'Finance quantitative',
      description:
        'Moteur d’allocation d’actifs et d’aide à la décision pour un PEA : gestion cœur / satellite, calibration walk-forward multi-périodes et rééquilibrage intelligent des versements.',
      context:
        'Gérer un PEA demande de la discipline : des versements réguliers, des parts entières uniquement et des arbitrages à limiter. Ce moteur applique une méthode plutôt que des intuitions.',
      approach:
        'Le portefeuille est séparé en deux poches : un cœur passif investi en continu et un satellite tactique piloté par des stratégies interchangeables. Les paramètres sont calibrés par optimisation walk-forward sur plusieurs horizons (1, 2, 3 et 5 ans) pour limiter le surapprentissage.',
      outcome:
        'Chaque jour, le moteur analyse le marché, met à jour l’état du portefeuille et produit le journal des ordres à exécuter. Les versements mensuels sont orientés vers les lignes les plus sous-pondérées.',
      h1: 'Ordres calculés en parts entières, reliquat de trésorerie conservé',
      h2: 'Stratégies modulaires, enregistrées dans un registre central',
      h3: 'Écritures atomiques de l’état et du journal d’ordres',
      v1: 'Analyse quotidienne — portefeuille d’exemple, cours simulés',
      v2: 'Ordres initiaux et versement mensuel — portefeuille d’exemple, cours simulés',
    },
    nexus: {
      category: 'Application de bureau',
      description:
        'Tableau de bord de bureau à widgets (agenda, mails, mémos, tâches, assistant IA), construit avec Tauri et Vue.',
      context:
        'Agenda, mails, notes et tâches vivent dans des applications séparées. Nexus Desk les réunit dans un tableau de bord de bureau unique.',
      approach:
        'Une application de bureau construite avec Tauri et Vue 3 : chaque fonction est un widget indépendant et l’état est géré avec Pinia.',
      outcome: 'Projet en cours de développement.',
      h1: 'Widgets indépendants : agenda, mails, mémos, tâches, assistant IA',
      h2: 'Thème personnalisable',
      h3: 'Lancement automatique au démarrage du système',
      v1: 'Tableau de bord en thème sombre — données d’exemple',
      v2: 'Éditeur de disposition des widgets, thème clair',
    },
    azygo: {
      category: 'Start-up · CRM associatif',
      description:
        'Outil clé en main pour les BDE : un CRM web pour gérer l’association et une application mobile pour la vie étudiante. Cofondateur, j’en dirige le volet commercial.',
      context:
        'Azygo aide les associations étudiantes à gérer leurs contacts, leurs partenaires, leurs événements et leurs tâches au même endroit. Nous sommes trois cofondateurs ; en tant que directeur général commercial, je porte l’offre, les écoles et les partenariats.',
      approach:
        'Les échanges avec les BDE et les écoles orientent l’offre et les priorités du produit. Les parcours sont conçus dans Figma, puis réalisés avec des interfaces Vue.js et des API Laravel sur des environnements Docker.',
      outcome:
        'Projet en cours — contrat signé avec une première école pilote, application mobile publiée et société en cours de création.',
      h1: 'Offre et modèle économique construits pour les écoles et les associations',
      h2: 'Négociation pilotée jusqu’à la signature avec une première école pilote',
      h3: 'CRM modulaire : contacts, partenaires, événements, tâches et adhésions',
      v1: 'Tâches de l’association en vue Kanban — données fictives',
      v2: 'Contacts du CRM — données fictives',
    },
    journal: {
      category: 'FinTech · Full-stack',
      description:
        'Journal de trading personnel auto-hébergé (plan de séance, trades, bilan, statistiques en R) avec serveur MCP pour l’analyse assistée par IA.',
      context:
        'Sans API côté courtier, suivre rigoureusement son plan de trading et analyser ses performances demande un outil dédié, rapide et entièrement maîtrisé.',
      approach:
        'Monorepo TypeScript réunissant une interface Nuxt 4, une API Fastify 5 et PostgreSQL 16 (Drizzle), le tout conteneurisé avec Docker et exposé derrière Caddy. Un serveur MCP intégré permet à Claude de lire les séances et d’enregistrer des retours structurés.',
      outcome:
        'Projet en cours — prêt à être déployé sur mon serveur personnel, avec tests Vitest, analyse de marché et serveur MCP fonctionnel.',
      h1: 'Suivi complet : plan de séance, exécutions, émotions et bilan',
      h2: 'Calcul automatique des métriques en R, espérance et statistiques par setup',
      h3: 'Serveur MCP HTTP sécurisé par jeton pour les revues assistées par IA',
      v1: 'Statistiques en R — données de démonstration',
      v2: 'Analyse d’un trade sur le graphique — données de démonstration',
    },
    bot: {
      category: 'Marchés · Automatisation',
      description:
        'Bot Discord personnel qui surveille l’actualité des marchés et macroéconomique et envoie les alertes prioritaires en message privé.',
      context:
        'Trier manuellement le flux d’actualités avant l’ouverture des séances fait perdre du temps. Ce bot filtre les nouvelles pertinentes sur les instruments suivis.',
      approach:
        'Service Node.js 22 / TypeScript utilisant discord.js, rss-parser et Zod, conteneurisé avec Docker. Chaque alerte est étiquetée selon les instruments (US100, FRA40, Or…), le contexte pré-ouverture et un biais heuristique ou issu de l’API (sans constituer un signal de trading).',
      outcome: 'Projet en cours — veille active en environnement Docker avec tests automatisés.',
      h1: 'Alertes prioritaires configurables par instrument et filtre macro',
      h2: 'Étiquetage pré-ouverture et estimation de biais haussier, baissier ou neutre',
      h3: 'Validation stricte de la configuration et des flux avec Zod',
      v1: 'Alertes générées par le bot — rendu local',
      v2: 'Commande /briefing — rendu local',
    },
    vps1: {
      category: 'Infrastructure · DevOps',
      description:
        'Plateforme serveur personnelle (Debian 13) conçue pour auto-héberger mes applications de manière sécurisée, reproductible et sauvegardée.',
      context:
        'Disposer d’un socle unique pour héberger mes projets personnels (dont journal-trading) sans dépendre de plateformes managées coûteuses ni sacrifier la sécurité.',
      approach:
        'Tout changement passe par du code versionné : préparation du serveur par des scripts idempotents, ressources cloud décrites avec OpenTofu, applications en conteneurs Docker derrière un reverse proxy commun, et sauvegardes chiffrées hors site.',
      outcome: 'Projet en cours — plateforme opérationnelle et documentée (runbook et modèle de sécurité).',
      h1: 'Administration par réseau privé et surface exposée réduite au minimum',
      h2: 'HTTPS automatique et contrat unique pour brancher une nouvelle application',
      h3: 'Sauvegardes chiffrées hors site, automatisées et restaurables par application',
      v1: 'Schéma d’architecture de la plateforme',
      v2: 'Validation des configurations OpenTofu et Caddy',
    },
  },
  quick: {
    title: 'Actions rapides',
    cvFr: { label: 'Télécharger mon CV (FR)', hint: 'PDF · version française' },
    cvEn: { label: 'Télécharger mon CV (EN)', hint: 'PDF · version anglaise' },
    cvUsUk: { label: 'CV international', hint: 'PDF · format US / UK' },
  },
  skills: {
    label: 'Allocation',
    title: 'Compétences',
    fullstack: 'Ingénierie full-stack et API',
    database: 'Bases de données et architecture',
    data: 'Données et automatisation',
    delivery: 'Conduite de projet',
    product: 'Alignement produit-tech',
    problem: 'Résolution de problèmes',
    groups: { front: 'Front-end', back: 'Back-end', data: 'Données', tools: 'Outils' },
  },
  contact: {
    label: 'Contact',
    title: 'Discutons de votre prochain projet.',
    cta: 'Écrire un mail',
    note: 'Ouvert aux opportunités en FinTech et aux projets full-stack.',
  },
  footer: { localTime: 'Lyon', backToTop: 'Haut de page', legal: 'Mentions légales' },
  legal: {
    title: 'Mentions légales',
    back: 'Retour à l’accueil',
    publisher: {
      title: 'Éditeur',
      text: 'Site personnel édité par Alexandre Budan, Lyon (France), qui en est aussi le directeur de la publication.',
    },
    host: {
      title: 'Hébergeur',
      text: 'OVH SAS, 2 rue Kellermann, 59100 Roubaix, France. Téléphone : 1007 (depuis la France).',
    },
    privacy: {
      title: 'Données personnelles',
      text: 'Ce site n’utilise ni cookie, ni mesure d’audience, ni service tiers. La langue choisie est mémorisée dans votre navigateur. Pour détecter les attaques et les pannes, le serveur tient des journaux techniques (adresse IP, page demandée, navigateur). Pour toute question ou demande concernant vos données, écrivez à l’adresse de contact.',
    },
    content: {
      title: 'Contenus',
      text: 'Les textes, visuels et le code du site sont la propriété de leur auteur, sauf mention contraire. Les cours et graphiques affichés sont décoratifs et ne constituent pas un conseil en investissement.',
    },
  },
}
