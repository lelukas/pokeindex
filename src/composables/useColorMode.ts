import { computed, ref, watch } from 'vue'
import type { IconName } from '@/components/icons/AppIcon.vue'
import { readStorage, writeStorage } from '@/utils/storage'

const STORAGE_KEY = 'pokeindex:color-mode'

/** In the order the toggle cycles through them. */
export const COLOR_MODES = [
  { id: 'light', label: 'Light', icon: 'sun' },
  { id: 'dark', label: 'Dark', icon: 'moon' },
  { id: 'system', label: 'System', icon: 'sun-moon' },
] as const satisfies readonly { id: string; label: string; icon: IconName }[]

export type ColorMode = (typeof COLOR_MODES)[number]['id']

function load(): ColorMode {
  const stored = readStorage(STORAGE_KEY)
  return COLOR_MODES.find((option) => option.id === stored)?.id ?? 'system'
}

/** Module scope: every `useColorMode()` call shares this state, like a Pinia store. */
const mode = ref<ColorMode>(load())

const systemQuery = window.matchMedia('(prefers-color-scheme: dark)')
const systemDark = ref(systemQuery.matches)
systemQuery.addEventListener('change', (event) => {
  systemDark.value = event.matches
})

const resolved = computed(() => (mode.value === 'system' ? (systemDark.value ? 'dark' : 'light') : mode.value))

watch(
  resolved,
  (value) => {
    document.documentElement.dataset.mode = value
  },
  { immediate: true },
)

watch(mode, (value) => writeStorage(STORAGE_KEY, value))

/**
 * The color mode the user picked (`system` follows the OS), persisted in localStorage.
 * `resolved` is the mode on screen, mirrored on `<html data-mode>`, where the dark tokens hook in.
 * `index.html` sets the attribute before the first paint.
 */
export function useColorMode() {
  const current = computed(() => COLOR_MODES.find((option) => option.id === mode.value) ?? COLOR_MODES[2])

  /** Moves to the next mode in `COLOR_MODES`, back to the first after the last. */
  function cycle() {
    const index = COLOR_MODES.findIndex((option) => option.id === mode.value)
    mode.value = COLOR_MODES[(index + 1) % COLOR_MODES.length].id
  }

  return { mode, resolved, current, cycle }
}
