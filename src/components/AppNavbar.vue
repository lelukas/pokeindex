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
</style>
