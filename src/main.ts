import '@fontsource-variable/inter'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource/instrument-serif/400.css'
import '@fontsource-variable/jetbrains-mono'
import { createApp } from 'vue'
import App from './App.vue'
import { vMagnetic } from './directives/magnetic'
import { vReveal } from './directives/reveal'
import { i18n } from './i18n'
import { router } from './router'
import './style.css'

const app = createApp(App).use(i18n).use(router).directive('magnetic', vMagnetic).directive('reveal', vReveal)

// Mount once the first route is resolved, so scroll-based measurements made
// on mount see the real page rather than an empty shell.
router.isReady().then(() => app.mount('#app'))
