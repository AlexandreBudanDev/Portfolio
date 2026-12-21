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
      progress: 'Avancement',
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
      role: 'Responsable technique et développeur full-stack',
      period: 'Nov. 2025 — Aujourd’hui',
      place: 'Lyon, France',
      b1: {
        label: 'Gouvernance du projet',
        text: 'Direction de l’initiative créative et produit, en coordonnant les efforts interfonctionnels liés à la refonte de l’identité de marque et au développement d’un CRM sur mesure.',
      },
      b2: {
        label: 'Conception produit et UI/UX',
        text: 'Conception des parcours utilisateur de bout en bout et des prototypes interactifs dans Figma, en conciliant expérience utilisateur et contraintes techniques.',
      },
      b3: {
        label: 'Développement full-stack',
        text: 'Développement d’interfaces web adaptatives avec Vue.js et d’API backend évolutives avec Laravel, sur des environnements Docker conteneurisés.',
      },
    },
    ucly: {
      role: 'Responsable de projet technique et ingénieur logiciel',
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
    stack: 'Stack',
    code: 'Code source',
    personal: 'Projet personnel',
    professional: 'Projet professionnel',
    repository: 'Voir le dépôt',
    private: 'Privé',
    context: 'Contexte',
    approach: 'Approche',
    outcome: 'Résultat',
    highlights: 'Points clés',
    visuals: 'Visuels',
    placeholder: 'Visuel à venir',
    next: 'Projet suivant',
  },
  projects: {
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
    },
    azygo: {
      category: 'Produit · CRM',
      description:
        'CRM sur mesure et refonte de l’identité de marque : parcours utilisateur, prototypes Figma, interfaces Vue.js et API Laravel.',
      context:
        'Chez Azygo, je dirige l’initiative créative et produit : la refonte de l’identité de marque et le développement d’un CRM sur mesure.',
      approach:
        'Les parcours utilisateur et les prototypes interactifs sont conçus dans Figma, puis réalisés avec des interfaces adaptatives en Vue.js et des API Laravel, sur des environnements Docker.',
      outcome: 'Projet en cours.',
      h1: 'Coordination des efforts interfonctionnels',
      h2: 'Conception des parcours utilisateur de bout en bout',
      h3: 'Environnements conteneurisés avec Docker',
    },
  },
  quick: {
    title: 'Actions rapides',
    cv: { label: 'Télécharger mon CV', hint: 'PDF · version française' },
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
  footer: { localTime: 'Lyon', backToTop: 'Haut de page' },
}
