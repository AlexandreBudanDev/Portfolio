# Portfolio — Alexandre Budan

Portfolio front-end immersif : Vue 3, TypeScript, Tailwind CSS 4, GSAP et WebGL.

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

- **Fond WebGL** — shader GLSL écrit à la main (bruit fractal déformé), réactif au pointeur, mis en pause hors écran.
- **Défilement fluide** — Lenis synchronisé avec GSAP ScrollTrigger.
- **Animations de texte** — titres révélés lettre par lettre ou mot par mot (`SplitText.vue`), paragraphe qui s'illumine au défilement.
- **Projets en défilement horizontal** — section épinglée sur desktop, pile verticale sur mobile.
- **Micro-interactions** — curseur personnalisé, boutons magnétiques (`v-magnetic`), cartes inclinées en 3D, halo qui suit le pointeur, bandeau défilant sensible à la vitesse de scroll.
- **Bilingue FR / EN** — vue-i18n, langue détectée puis mémorisée.
- **Accessibilité** — `prefers-reduced-motion` respecté partout, texte animé doublé pour les lecteurs d'écran, navigation au clavier.

## Structure

```
src/
├── components/   Composants réutilisables (curseur, preloader, shader, SplitText…)
├── sections/     Les sections de la page, dans l'ordre d'affichage
├── directives/   v-reveal et v-magnetic
├── lib/          Configuration GSAP / Lenis et utilitaires pointeur
├── i18n/         Traductions FR et EN
└── content/      Données du site (identité, projets, stack)
```

## Personnaliser le contenu

Le contenu actuel est **fictif**. Tout se remplace à deux endroits :

- `src/content/site.ts` — nom, e-mail, réseaux, liste des projets, stack.
- `src/i18n/locales/fr.ts` et `en.ts` — tous les textes.

Les couleurs et polices sont des variables dans le bloc `@theme` de `src/style.css`.
