import { ref, watch } from 'vue'

export const THEMES = [
  { id: 'default', label: 'Default Theme' },
  { id: 'sword', label: 'Pokémon Sword / Shield' },
  { id: 'gold', label: 'Pokémon Gold / Silver' },
]

/** Module scope: every `useTheme()` call shares this state, like a Pinia store. */
const theme = ref(THEMES[0].id)

watch(
  theme,
  (value) => {
    document.documentElement.dataset.theme = value
  },
  { immediate: true },
)

/** The active theme id. It is mirrored on `<html data-theme>`, where the theme tokens hook in. */
export function useTheme() {
  return { theme, themes: THEMES }
}
