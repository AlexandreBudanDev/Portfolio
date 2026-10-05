import type { Directive } from 'vue'
import { canHover, gsap, prefersReducedMotion } from '../lib/motion'

const cleanups = new WeakMap<HTMLElement, () => void>()

/** Pulls the element toward the pointer; the value is the pull strength (0–1). */
export const vMagnetic: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (!canHover() || prefersReducedMotion()) return
    const strength = binding.value ?? 0.12
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      xTo((event.clientX - (rect.left + rect.width / 2)) * strength)
      yTo((event.clientY - (rect.top + rect.height / 2)) * strength)
    }
    const onLeave = () => {
      xTo(0)
      yTo(0)
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    cleanups.set(el, () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    })
  },
  unmounted(el) {
    cleanups.get(el)?.()
  },
}
