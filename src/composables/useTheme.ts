import { ref, watch } from 'vue'
import { readStorage, writeStorage } from '@/utils/storage'

const STORAGE_KEY = 'pokeindex:theme'

export const THEMES = [
  { id: 'default', label: 'Default Theme' },
  { id: 'sword', label: 'Pokémon Sword / Shield' },
  { id: 'gold', label: 'Pokémon Gold / Silver' },
]

function load() {
  const stored = readStorage(STORAGE_KEY)
  return THEMES.find((option) => option.id === stored)?.id ?? THEMES[0].id
}

/** Module scope: every `useTheme()` call shares this state, like a Pinia store. */
const theme = ref(load())

watch(
  theme,
  (value) => {
    document.documentElement.dataset.theme = value
  },
  { immediate: true },
)

watch(theme, (value) => writeStorage(STORAGE_KEY, value))

/**
 * The active theme id, persisted in localStorage. It is mirrored on `<html data-theme>`,
 * where the theme tokens hook in. `index.html` sets the attribute before the first paint.
 */
export function useTheme() {
  return { theme, themes: THEMES }
}
