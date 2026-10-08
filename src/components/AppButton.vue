<script setup lang="ts">
withDefaults(
  defineProps<{
    /** `primary` is the filled blue call to action; `secondary` is the outlined toolbar button. */
    variant?: 'primary' | 'secondary'
    /** Marks the button as the active view. Colors the slotted icon on `secondary`. */
    selected?: boolean
  }>(),
  { variant: 'primary', selected: false },
)
</script>

<template>
  <button class="button" :class="[`button--${variant}`, { 'button--selected': selected }]" type="button">
    <slot />
  </button>
</template>

<style scoped>
.button {
  font: inherit;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-sm);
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

.button--primary {
  padding: var(--spacing-3) var(--spacing-8);
  border: 0;
  border-radius: var(--radius-md);
  background: var(--color-primary);
  color: var(--color-on-primary);

  &:hover:not(:disabled) {
    background: var(--color-primary-hover);
  }
}

.button--secondary {
  block-size: var(--block-size-lg); /* Same as the mode toggle */
  padding-inline: var(--spacing-4);
  border: var(--border-width-1) solid var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-ink);

  &:hover:not(:disabled) {
    background: var(--color-surface-muted);
    color: var(--color-primary);
  }

  &.button--selected :slotted(svg) {
    color: var(--color-primary);
  }
}

[data-theme='sword'] .button--secondary.button--selected :slotted(svg) {
  color: var(--color-accent);
}

[data-theme='gold'] .button--primary {
  border: var(--border-width-2) solid var(--color-primary);
  box-shadow: inset 0 0 0 var(--border-width-1) var(--color-on-primary);
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);

  &:hover:not(:disabled) {
    border-color: var(--color-primary);
  }
}
</style>
