import type { Directive } from 'vue'
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/motion'

interface RevealOptions {
  delay?: number
  y?: number
}

const triggers = new WeakMap<HTMLElement, ScrollTrigger>()

/** Fades an element up the first time it scrolls into view. */
export const vReveal: Directive<HTMLElement, RevealOptions | undefined> = {
  mounted(el, binding) {
    if (prefersReducedMotion()) return
    const { delay = 0, y = 40 } = binding.value ?? {}
    gsap.set(el, { autoAlpha: 0, y })
    triggers.set(
      el,
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () =>
          gsap.to(el, { autoAlpha: 1, y: 0, duration: 1.1, delay, ease: 'expo.out' }),
      }),
    )
  },
  unmounted(el) {
    triggers.get(el)?.kill()
  },
}
