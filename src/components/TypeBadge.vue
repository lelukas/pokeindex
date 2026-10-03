<script setup lang="ts">
withDefaults(
  defineProps<{
    /** PokéAPI type name. Sets the label and the color (`--type-<name>`). */
    type: string
    size?: 'sm' | 'md'
  }>(),
  { size: 'sm' },
)
</script>

<template>
  <span
    class="type-badge"
    :class="`type-badge--${size}`"
    :style="{ background: `var(--type-${type}, var(--color-on-surface-muted))` }"
  >
    {{ type }}
  </span>
</template>

<style scoped>
.type-badge {
  padding-inline: 0.625rem; /* 10px, plus the 1px border */
  border: var(--border-width-1) solid var(--color-line);
  border-radius: var(--radius-full);
  color: var(--color-on-type);
  font-size: var(--font-size-xs);
  line-height: var(--line-height-xs);
  font-weight: var(--font-weight-semibold);
}

/* Same size as the filter tags. */
.type-badge--md {
  padding: var(--spacing-1) var(--spacing-3);
  font-size: var(--font-size-sm);
  line-height: var(--line-height-sm);
}
</style>
