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
- **Statuts en cours** — trois vignettes Dev / Finance / Autre dans le hero, chacune avec sa teinte, son pictogramme et une barre d'avancement (valeurs fictives, dans `src/content/site.ts`).
- **Fond vivant** — grille de papier millimétré et halos en parallaxe sur toute la page, chandeliers décoratifs qui s'impriment au défilement.
- **Animations de texte** — titres révélés au défilement (`SplitText.vue`), paragraphe de profil qui s'illumine mot par mot, barres de compétences animées.
- **Micro-interactions** — défilement fluide (Lenis + GSAP ScrollTrigger), curseur en croix façon plateforme de trading, boutons légèrement magnétiques (`v-magnetic`).
- **Bilingue FR / EN** — vue-i18n, langue détectée puis mémorisée.
- **Accessibilité** — `prefers-reduced-motion` respecté partout, texte animé doublé pour les lecteurs d'écran, navigation au clavier.

## Structure

```
src/
├── components/   Composants réutilisables (graphiques, fond, curseur, SplitText…)
├── sections/     Les sections de la page, dans l'ordre d'affichage
├── directives/   v-reveal et v-magnetic
├── lib/          Configuration GSAP / Lenis
├── i18n/         Traductions FR et EN
└── content/      Données du site (identité, expériences, projets, compétences)
```

## Modifier le contenu

- `src/content/site.ts` — identité, e-mail, expériences, projets, compétences, places de marché.
- `src/i18n/locales/fr.ts` et `en.ts` — tous les textes.

Les couleurs et polices sont des variables dans le bloc `@theme` de `src/style.css`.
