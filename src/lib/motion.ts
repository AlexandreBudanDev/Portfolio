import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

let lenis: Lenis | null = null

/** Smooth scrolling driven by the GSAP ticker so ScrollTrigger stays in sync. */
export function initSmoothScroll() {
  if (lenis || prefersReducedMotion()) return
  lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.09 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis?.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
}

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

/** Scrolls the page to a position or a selector, through Lenis when it is running. */
export function scrollToTarget(target: number | string) {
  if (lenis) lenis.scrollTo(target, { duration: 1.1 })
  else if (typeof target === 'number') window.scrollTo({ top: target })
  else document.querySelector(target)?.scrollIntoView()
}

/** Same, without animation and even while scrolling is locked (page changes). */
export function jumpTo(target: number | string) {
  if (lenis) {
    lenis.resize()
    lenis.scrollTo(target, { immediate: true, force: true })
  } else if (typeof target === 'number') window.scrollTo({ top: target })
  else document.querySelector(target)?.scrollIntoView()
}

export { gsap, ScrollTrigger }
