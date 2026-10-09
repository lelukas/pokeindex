<script setup lang="ts">
import AppButton from '@/components/AppButton.vue'
import AppIcon from '@/components/icons/AppIcon.vue'
import IconButton from '@/components/IconButton.vue'
import ThemeDropdown from '@/components/ThemeDropdown.vue'
import { useColorMode } from '@/composables/useColorMode'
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
const { current, cycle } = useColorMode()
</script>

<template>
  <header class="navbar">
    <h1 class="title">Pocket Pokédex</h1>
    <div class="actions">
      <AppButton class="favorites" variant="secondary" :selected="showingFavorites" @click="emit('toggleFavorites')">
        <AppIcon name="star" :size="16" />
        <span class="favorites-label">
          {{ showingFavorites ? 'See All Pokémons' : 'Show my favorites' }}
        </span>
      </AppButton>
      <ThemeDropdown v-model="theme" :options="themes" />
      <IconButton
        class="mode"
        :label="`Color mode: ${current.label}. Click to change`"
        :title="`Color mode: ${current.label}`"
        :icon="current.icon"
        @click="cycle"
      />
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
  font-size: var(--font-size-xl);
  line-height: var(--line-height-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-on-canvas);

  @media (--md) {
    font-size: var(--font-size-3xl);
    line-height: var(--line-height-3xl);
  }
}

.actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
}

.actions .favorites {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  inline-size: var(--block-size-lg);
  padding-inline: 0;

  @media (--md) {
    inline-size: auto;
    padding-inline: var(--spacing-4);
  }
}

/* Icon only on small screens; the text stays available to screen readers. */
.favorites-label {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;

  @media (--md) {
    position: static;
    inline-size: auto;
    block-size: auto;
    overflow: visible;
    clip-path: none;
  }
}

[data-theme='sword'] .navbar,
[data-theme='gold'] .navbar {
  position: relative;
  z-index: 1;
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
    clip-path: polygon(0 0, 100% 0, calc(100% - var(--slant-lg)) 100%, 0 100%);
  }
}

[data-theme='gold'] .navbar::after {
  content: none;
}

[data-theme='sword'] .title,
[data-theme='gold'] .title {
  color: var(--color-on-accent);
}

[data-theme='gold'] .title {
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);

  @media (--md) {
    font-size: var(--font-size-3xl);
    line-height: var(--line-height-3xl);
  }
}

/* The app bar is black, so its buttons are white on black and invert on hover or when selected. */
[data-theme='gold'] .actions {
  .favorites,
  .mode {
    border-color: var(--color-on-accent);
    background: var(--color-accent);
    color: var(--color-on-accent);

    &:hover:not(:disabled),
    &.button--selected {
      background: var(--color-on-accent);
      color: var(--color-accent);
    }

    &:focus-visible {
      outline-color: var(--color-on-accent);
    }
  }
}
</style>
