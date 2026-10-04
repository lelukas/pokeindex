<script setup lang="ts">
import type { LucideIcon } from '@lucide/vue'

withDefaults(
  defineProps<{
    /** Accessible name. Required because the button has no visible text. */
    label: string
    icon: LucideIcon
    shape?: 'square' | 'round'
  }>(),
  { shape: 'square' },
)
</script>

<template>
  <button
    class="icon-button"
    :class="`icon-button--${shape}`"
    type="button"
    :aria-label="label"
  >
    <component :is="icon" />
  </button>
</template>

<style scoped>
.icon-button {
  display: grid;
  place-items: center;
  border: var(--border-width-1) solid var(--color-line);
  background: var(--color-surface);
  font: inherit;
  font-size: var(--font-size-md);
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
}

/* Mode toggle: ink icon that turns blue on hover. */
.icon-button--square {
  inline-size: 2.5rem; /* 40px */
  block-size: 2.5rem;
  border-radius: var(--radius-md);
  color: var(--color-ink);

  &:hover:not(:disabled) {
    background: var(--color-surface-muted);
    color: var(--color-primary);
  }
}

/* Add to team: blue icon, and the border turns blue on hover. */
.icon-button--round {
  inline-size: 1.75rem; /* 28px */
  block-size: 1.75rem;
  border-radius: var(--radius-full);
  color: var(--color-primary);

  &:hover:not(:disabled) {
    background: var(--color-surface-muted);
    border-color: var(--color-primary);
  }
}
</style>
