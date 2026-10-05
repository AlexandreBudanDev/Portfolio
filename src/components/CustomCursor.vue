<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { canHover } from '../lib/motion'

// Trading-style crosshair that replaces the native pointer on mouse devices.
const cursor = ref<HTMLElement | null>(null)
const enabled = ref(false)
const label = ref('')
const active = ref(false)

let cleanup: (() => void) | undefined

onMounted(() => {
  if (!canHover()) return
  enabled.value = true

  // The element only exists after `enabled` flips, so wire it on the next frame.
  requestAnimationFrame(() => {
    const el = cursor.value
    if (!el) return
    const root = document.documentElement

    const onMove = (event: PointerEvent) => {
      el.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
      el.style.opacity = '1'
      // The native pointer is only hidden once the crosshair is actually tracking.
      root.classList.add('has-crosshair')
    }
    const onOver = (event: PointerEvent) => {
      const target = event.target as Element
      active.value = !!target.closest('a, button')
      label.value = target.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? ''
    }
    const onLeave = () => (el.style.opacity = '0')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    root.addEventListener('pointerleave', onLeave)
    cleanup = () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      root.removeEventListener('pointerleave', onLeave)
      root.classList.remove('has-crosshair')
    }
  })
})

onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <div
    v-if="enabled"
    ref="cursor"
    aria-hidden="true"
    class="pointer-events-none fixed top-0 left-0 z-[70] opacity-0 mix-blend-difference transition-opacity duration-200"
  >
    <!-- Over a clickable target the cross tightens and turns into an × -->
    <div
      class="crosshair transition-transform duration-300 ease-expo"
      :class="active ? 'scale-75 rotate-45' : ''"
    />
    <span
      class="absolute top-3.5 left-3.5 font-mono text-[0.625rem] tracking-wider whitespace-nowrap text-white uppercase transition-opacity duration-200"
      :class="label ? 'opacity-100' : 'opacity-0'"
    >
      {{ label }}
    </span>
  </div>
</template>

<style scoped>
.crosshair::before,
.crosshair::after {
  content: '';
  position: absolute;
  background: #fff;
}

.crosshair::before {
  top: -0.5px;
  left: -11px;
  width: 22px;
  height: 1px;
}

.crosshair::after {
  top: -11px;
  left: -0.5px;
  width: 1px;
  height: 22px;
}
</style>
