# Portfolio — Alexandre Budan

Portfolio d'un développeur full-stack tourné vers la FinTech, avec une direction artistique inspirée des salles de marché : Vue 3, TypeScript, Tailwind CSS 4 et GSAP.

## Démarrer

```bash
npm install
npm run dev
```

| Commande          | Rôle                                               |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Serveur de développement avec rechargement à chaud |
| `npm run build`   | Vérification des types puis build dans `dist/`     |
| `npm run preview` | Aperçu local du build de production                |

## Ce qu'il y a dedans

- **Graphique de cours vivant** — courbe générée en Canvas 2D qui « cote » en continu dans le hero, avec réticule et étiquette de prix au survol (données purement décoratives).
- **Séances de marché en temps réel** — état ouvert / fermé de Paris, Londres, New York et Tokyo, calculé depuis l'heure réelle (jours fériés ignorés).
- **Bandeau de cotation** — la stack défile comme un ticker, plus vite quand on scrolle.
- **Carrousel de projets** — section épinglée pilotée par le défilement de la page (ou les flèches), sur un graphique façon plateforme de trading (chandeliers, moyenne mobile, volumes) qui avance ou recule selon le sens de navigation.
- **Pages projet** — un gabarit unique (`src/pages/ProjectPage.vue`) alimenté par les données, ouvert depuis le carrousel.
- **Transition de page** — des barres montent comme un histogramme pour couvrir l'écran, la page change derrière, puis elles se retirent.
- **Actions rapides** — bouton flottant en bas à droite (téléchargement du CV pour l'instant).
- **Statuts en cours** — trois vignettes Dev / Finance / Autre dans le hero, chacune avec sa teinte, son pictogramme et une note au clic.
- **Fond vivant** — grille de papier millimétré et halos en parallaxe sur toute la page, chandeliers décoratifs qui s'impriment au défilement.
- **Animations de texte** — titres révélés au défilement (`SplitText.vue`), paragraphe de profil qui s'illumine mot par mot, barres de compétences animées.
- **Micro-interactions** — défilement fluide (Lenis + GSAP ScrollTrigger), curseur en croix façon plateforme de trading, boutons légèrement magnétiques (`v-magnetic`).
- **Bilingue FR / EN** — vue-i18n, langue détectée puis mémorisée.
- **Accessibilité** — `prefers-reduced-motion` respecté partout, texte animé doublé pour les lecteurs d'écran, navigation au clavier.

## Structure

```
src/
├── pages/        Accueil et gabarit de page projet (vue-router)
├── components/   Composants réutilisables (graphiques, fond, curseur, SplitText…)
├── sections/     Les sections de la page, dans l'ordre d'affichage
├── directives/   v-reveal et v-magnetic
├── lib/          Configuration GSAP / Lenis
├── i18n/         Traductions FR et EN
└── content/      Données du site (identité, expériences, projets, compétences)
```

## Modifier le contenu

- `src/content/site.ts` — identité, e-mail, expériences, projets, compétences, statuts, actions rapides, places de marché.
- `src/i18n/locales/fr.ts` et `en.ts` — tous les textes.

**Ajouter un projet** : une entrée dans `projects` (`site.ts`) et ses textes sous `projects.<id>` dans les deux fichiers de langue. Sa carte et sa page `/projects/<id>` sont créées automatiquement.

**Ajouter ou remplacer une capture** : une image 16:9 (WebP, 1920 × 1080) dans `public/projects/`, déclarée dans `visuals` (`site.ts`) et légendée par `v1` / `v2` dans les deux fichiers de langue. Uniquement des données de démonstration, et la légende le précise.

**Ajouter une action rapide** : une entrée dans `quickActions` (`site.ts`), son icône dans `QuickActions.vue` et son libellé sous `quick.<id>`.

Les couleurs et polices sont des variables dans le bloc `@theme` de `src/style.css`.

## Déploiement

Site statique servi par Caddy dans un conteneur sans privilège, derrière un reverse proxy partagé qui termine le TLS (réseau Docker `edge`, aucun port publié).

```bash
cp deploy/.env.example deploy/.env     # SITE_DOMAIN, SITE_WWW
docker compose -f deploy/compose.prod.yml up -d --build
sudo PLATFORM_CONF_DIR=… PLATFORM_DIR=… deploy/register.sh   # à refaire seulement si le domaine change
```

Mettre à jour : `git pull`, puis la commande `docker compose` ci-dessus.

- `deploy/Caddyfile` — cache, en-têtes de sécurité (CSP) et repli des URL de pages sur `index.html`. Un script, une police ou une image d'un autre domaine serait bloqué : l'ajouter d'abord à la CSP.
- **Adresse publique** — `site.url` (`src/content/site.ts`), `index.html`, `public/robots.txt` et `public/sitemap.xml`. Ajouter aussi tout nouveau projet au sitemap.
- `public/og.png` — image affichée lors d'un partage (1200 × 630).
