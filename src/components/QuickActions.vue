<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { quickActions } from '../content/site'
import { appReady } from '../lib/state'

const { t } = useI18n()
const root = ref<HTMLElement | null>(null)
const open = ref(false)

// One SVG path per action id; add an entry here when adding an action.
const downloadIcon = ['M12 3v12', 'm7 10 5 5 5-5', 'M5 21h14']
const icons: Record<(typeof quickActions)[number]['id'], string[]> = {
  cvFr: downloadIcon,
  cvEn: downloadIcon,
  cvUsUk: downloadIcon,
}

const fileUrl = (file: string) => import.meta.env.BASE_URL + encodeURI(file)

function onPointerDown(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) open.value = false
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') open.value = false
}

onMounted(() => {
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <!-- The wrapper lets clicks through: only the menu and its button catch them -->
  <div
    ref="root"
    class="pointer-events-none fixed right-4 bottom-4 z-[56] flex flex-col items-end gap-2 transition-[opacity,translate] duration-700 ease-expo md:right-6 md:bottom-6"
    :class="appReady ? 'opacity-100' : 'translate-y-4 opacity-0'"
  >
    <div
      id="quick-actions"
      class="w-72 origin-bottom-right rounded-xl border border-line bg-surface/95 p-1.5 shadow-2xl shadow-black/50 backdrop-blur-md transition-[opacity,scale] duration-300 ease-expo"
      :class="open ? 'pointer-events-auto scale-100 opacity-100' : 'scale-95 opacity-0'"
      :inert="!open"
    >
      <p class="eyebrow px-2.5 pt-2 pb-1.5">{{ t('quick.title') }}</p>
      <ul>
        <li v-for="action in quickActions" :key="action.id">
          <a
            :href="fileUrl(action.file)"
            :download="action.download"
            class="group flex items-center gap-3 rounded-lg px-2.5 py-2 transition-colors duration-200 hover:bg-white/5"
            @click="open = false"
          >
            <span
              class="flex size-8 shrink-0 items-center justify-center rounded-md border border-line text-accent transition-colors duration-200 group-hover:border-accent/50"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-4"
                aria-hidden="true"
              >
                <path v-for="path in icons[action.id]" :key="path" :d="path" />
              </svg>
            </span>
            <span class="min-w-0">
              <span class="block text-[0.8125rem] text-paper">{{ t(`quick.${action.id}.label`) }}</span>
              <span class="block font-mono text-[0.625rem] tracking-wider text-mute">
                {{ t(`quick.${action.id}.hint`) }}
              </span>
            </span>
          </a>
        </li>
      </ul>
    </div>

    <button
      type="button"
      class="flex size-11 items-center justify-center rounded-xl border bg-surface/90 backdrop-blur-md transition-colors duration-300 hover:border-accent hover:text-accent"
      :class="[open ? 'border-accent text-accent' : 'border-line', appReady && 'pointer-events-auto']"
      :aria-label="t('quick.title')"
      :aria-expanded="open"
      aria-controls="quick-actions"
      @click="open = !open"
    >
      <!-- Lightning bolt, turning into a close cross while the menu is open -->
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-5 transition-transform duration-300 ease-expo"
        :class="open ? 'rotate-90' : ''"
        aria-hidden="true"
      >
        <path v-if="open" d="M6 6l12 12M18 6 6 18" />
        <path v-else d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12z" />
      </svg>
    </button>
  </div>
</template>
