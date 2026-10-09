<script lang="ts">
import { Brush, Check, ChevronDown, Minus, Moon, Plus, Star, Sun, SunMoon, X } from '@lucide/vue'

export type IconName = 'star' | 'sun' | 'moon' | 'sun-moon' | 'brush' | 'chevron-down' | 'check' | 'plus' | 'minus' | 'x'

function lucide(name: IconName) {
  switch (name) {
    case 'star':
      return Star
    case 'sun':
      return Sun
    case 'moon':
      return Moon
    case 'sun-moon':
      return SunMoon
    case 'brush':
      return Brush
    case 'chevron-down':
      return ChevronDown
    case 'check':
      return Check
    case 'plus':
      return Plus
    case 'minus':
      return Minus
    case 'x':
      return X
  }
}
</script>

<script setup lang="ts">
import PixelIcon from '@/components/icons/PixelIcon.vue'
import { useTheme } from '@/composables/useTheme'

defineProps<{
  name: IconName
  /** Size in px for the line icons. The Gold pixel icons size themselves. */
  size?: number
}>()

const { theme } = useTheme()
</script>

<template>
  <PixelIcon v-if="theme === 'gold'" :name="name" />
  <component :is="lucide(name)" v-else :size="size" />
</template>
