<script setup lang="ts">
import AppIcon, { type IconName } from '@/components/icons/AppIcon.vue'

withDefaults(
  defineProps<{
    /** Accessible name. Required because the button has no visible text. */
    label: string
    icon: IconName
    shape?: 'square' | 'round'
    /** `primary` is filled blue; `secondary` is outlined. */
    variant?: 'primary' | 'secondary'
  }>(),
  { shape: 'square', variant: 'secondary' },
)
</script>

<template>
  <button
    class="icon-button"
    :class="[`icon-button--${shape}`, `icon-button--${variant}`]"
    type="button"
    :aria-label="label"
  >
    <AppIcon :name="icon" />
  </button>
</template>

<style scoped>
.icon-button {
  display: grid;
  place-items: center;
  border: var(--border-width-1) solid var(--color-line);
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

.icon-button--square {
  inline-size: var(--block-size-lg);
  block-size: var(--block-size-lg);
  border-radius: var(--radius-md);
}

.icon-button--round {
  inline-size: 1.75rem; /* 28px */
  block-size: 1.75rem;
  border-radius: var(--radius-full);
}

/* Ink icon that turns blue on hover. */
.icon-button--secondary {
  background: var(--color-surface);
  color: var(--color-ink);

  &:hover:not(:disabled) {
    background: var(--color-surface-muted);
    color: var(--color-primary);
  }

  /* Blue icon, and the border turns blue on hover. */
  &.icon-button--round {
    color: var(--color-primary);

    &:hover:not(:disabled) {
      border-color: var(--color-primary);
    }
  }
}

.icon-button--primary {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: var(--color-on-primary);

  &:hover:not(:disabled) {
    border-color: var(--color-primary-hover);
    background: var(--color-primary-hover);
  }
}

[data-theme='gold'] .icon-button--secondary:hover:not(:disabled) {
  background: var(--color-primary);
  color: var(--color-on-primary);
}
</style>
