<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { canHover, gsap, prefersReducedMotion } from '../lib/motion'

const ring = ref<HTMLElement | null>(null)
const enabled = ref(false)
const label = ref('')
const active = ref(false)

let cleanup: (() => void) | undefined

onMounted(() => {
  if (!canHover() || prefersReducedMotion()) return
  enabled.value = true

  // The ring only exists after `enabled` flips, so wire it on the next frame.
  requestAnimationFrame(() => {
    const el = ring.value
    if (!el) return
    gsap.set(el, { xPercent: -50, yPercent: -50 })
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })

    const onMove = (event: PointerEvent) => {
      xTo(event.clientX)
      yTo(event.clientY)
      el.style.opacity = '1'
    }
    const onOver = (event: PointerEvent) => {
      const target = (event.target as Element).closest<HTMLElement>('a, button, [data-cursor]')
      active.value = !!target
      label.value = target?.dataset.cursor ?? ''
    }
    const onOut = () => (el.style.opacity = '0')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onOut)
    cleanup = () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onOut)
    }
  })
})

onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <div
    v-if="enabled"
    ref="ring"
    aria-hidden="true"
    class="pointer-events-none fixed top-0 left-0 z-[70] flex items-center justify-center rounded-full opacity-0 transition-[width,height,background-color,border-color] duration-300 ease-expo"
    :class="
      label
        ? 'size-16 border border-transparent bg-accent text-ink'
        : active
          ? 'size-10 border border-accent bg-accent/10'
          : 'size-5 border border-paper/40'
    "
  >
    <span v-if="label" class="font-mono text-[0.625rem] font-medium tracking-wider uppercase">{{ label }}</span>
  </div>
</template>
