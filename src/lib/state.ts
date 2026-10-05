import { ref } from 'vue'

/** Turns true once the preloader has finished: entrance animations wait for it. */
export const appReady = ref(false)
