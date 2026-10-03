<script setup lang="ts">
defineProps<{
  /** PokéAPI type name. Sets the label and the color (`--type-<name>`). */
  type: string
  selected?: boolean
}>()
</script>

<template>
  <button
    class="filter-tag"
    :class="{ 'filter-tag--selected': selected }"
    :style="{ '--tag-color': `var(--type-${type}, var(--color-on-surface-muted))` }"
    type="button"
    :aria-pressed="selected ?? false"
  >
    {{ type }}
  </button>
</template>

<style scoped>
.filter-tag {
  padding: var(--spacing-1) var(--spacing-3);
  border: var(--border-width-1) solid var(--tag-color);
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-on-canvas);
  font: inherit;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-sm);
  text-transform: capitalize;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--tag-color);
    outline-offset: 2px;
  }
}

.filter-tag--selected {
  background: var(--tag-color);
  color: var(--color-on-type);
}
</style>
