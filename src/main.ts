import '@fontsource-variable/inter'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource/instrument-serif/400.css'
import '@fontsource-variable/jetbrains-mono'
import { createApp } from 'vue'
import App from './App.vue'
import { vMagnetic } from './directives/magnetic'
import { vReveal } from './directives/reveal'
import { i18n } from './i18n'
import './style.css'

createApp(App).use(i18n).directive('magnetic', vMagnetic).directive('reveal', vReveal).mount('#app')
