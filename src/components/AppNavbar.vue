<script setup lang="ts">
import { Sun } from '@lucide/vue'
import AppButton from '@/components/AppButton.vue'
import IconButton from '@/components/IconButton.vue'
import ThemeDropdown from '@/components/ThemeDropdown.vue'
import { useTheme } from '@/composables/useTheme'

defineProps<{
  /** Whether the favorites list is on screen. Swaps the label of the view button. */
  showingFavorites: boolean
}>()

const emit = defineEmits<{
  /** The favorites button was clicked. */
  toggleFavorites: []
}>()

const { theme, themes } = useTheme()
</script>

<template>
  <header class="navbar">
    <h1 class="title">Pocket Pokédex</h1>
    <div class="actions">
      <AppButton variant="secondary" @click="emit('toggleFavorites')">
        {{ showingFavorites ? 'See All Pokémons' : 'Show my favorites' }}
      </AppButton>
      <ThemeDropdown v-model="theme" :options="themes" />
      <IconButton label="Toggle mode" :icon="Sun" />
    </div>
  </header>
</template>

<style scoped>
.navbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
}

.title {
  font-size: var(--font-size-3xl);
  line-height: var(--line-height-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-on-canvas);
}

.actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
}

[data-theme='sword'] .navbar {
  position: relative;
  isolation: isolate;

  &::before {
    content: '';
    position: absolute;
    z-index: -1;
    inset-block: calc(-1 * var(--spacing-8)) calc(-1 * var(--spacing-4));
    inset-inline: 0;
    background: var(--color-accent);
    box-shadow: 0 0 0 100vmax var(--color-accent);
    clip-path: inset(0 -100vmax);
  }

  &::after {
    content: '';
    position: absolute;
    z-index: -1;
    inset-block: calc(-1 * var(--spacing-8)) calc(-1 * var(--spacing-4));
    inset-inline: calc((100% - 100vw) / 2) calc(100% - 20rem);
    background: var(--color-accent-dark);
    clip-path: polygon(0 0, 100% 0, calc(100% - 2.4rem) 100%, 0 100%);
  }
}

[data-theme='sword'] .title {
  color: var(--color-on-accent);
}
</style>
