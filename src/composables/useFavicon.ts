import { watch } from 'vue'
import { useTheme } from '@/composables/useTheme'

/** The icon of each theme, in `public/`. A theme that is not here gets the default one. */
const ICONS: Record<string, string> = {
  default: '/favicon.png',
  sword: '/favicon-sword.png',
  gold: '/favicon-gold.png',
}

/**
 * Keeps the tab icon in step with the theme: a Pikachu in the style of each one.
 * Call it once, from the root component.
 */
export function useFavicon() {
  const { theme } = useTheme()

  watch(
    theme,
    (value) => {
      const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
      if (link) link.href = ICONS[value] ?? ICONS.default
    },
    { immediate: true },
  )
}
