export default {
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
  },
  about: {
    label: 'Profil',
    text: 'Ingénieur full-stack et lead technique, doté d’une solide expérience dans l’alignement entre vision produit et livraison. Passionné par les mécanismes de marché et les systèmes quantitatifs, je souhaite mettre mon parcours d’ingénieur au service de la FinTech.',
    facts: {
      location: { label: 'Localisation', value: 'Lyon et alentours, France' },
      role: { label: 'Poste actuel', value: 'Responsable technique — Azygo' },
      education: {
        label: 'Formation',
        value: 'Master 2 Expert en développement full-stack, Ynov Lyon (attendu 2027, titre RNCP niveau 7)',
      },
      languages: { label: 'Langues', value: 'Français natif · Anglais professionnel (B2 / C1)' },
      focus: { label: 'Cap', value: 'FinTech, marchés, systèmes quantitatifs' },
      offMarket: { label: 'Hors marché', value: 'Course à pied, escalade, tennis, piano' },
    },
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
    open: 'Voir le dépôt',
    drag: 'Glisser',
    previous: 'Projet précédent',
    next: 'Projet suivant',
    professional: 'Projet professionnel',
  },
  projects: {
    pea: {
      category: 'Finance quantitative',
      description:
        'Moteur d’allocation d’actifs et d’aide à la décision pour un PEA : gestion cœur / satellite, calibration walk-forward multi-périodes et rééquilibrage intelligent des versements.',
    },
    nexus: {
      category: 'Application de bureau',
      description:
        'Tableau de bord de bureau à widgets (agenda, mails, mémos, tâches, assistant IA), construit avec Tauri et Vue.',
    },
    azygo: {
      category: 'Produit · CRM',
      description:
        'CRM sur mesure et refonte de l’identité de marque : parcours utilisateur, prototypes Figma, interfaces Vue.js et API Laravel.',
    },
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
