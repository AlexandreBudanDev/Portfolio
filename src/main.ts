import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/syne'
import { createApp } from 'vue'
import App from './App.vue'
import { vMagnetic } from './directives/magnetic'
import { vReveal } from './directives/reveal'
import { i18n } from './i18n'
import './style.css'

createApp(App).use(i18n).directive('magnetic', vMagnetic).directive('reveal', vReveal).mount('#app')
