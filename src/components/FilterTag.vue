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

[data-theme='sword'] .filter-tag {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  block-size: 2rem; /* 32px */
  padding-block: 0;
  padding-inline: var(--spacing-4);
  border: 0;
  border-radius: 0;
  background: var(--tag-color);
  clip-path: polygon(0.625rem 0, 100% 0, calc(100% - 0.625rem) 100%, 0 100%);

  /* The tag color shows as a 2px frame around this fill, since a border would be cut by the slant. */
  &::before {
    content: '';
    position: absolute;
    z-index: -1;
    inset: var(--border-width-2);
    background: var(--color-surface);
    clip-path: polygon(0.625rem 0, 100% 0, calc(100% - 0.625rem) 100%, 0 100%);
  }

  /* An outline would be cut too, so focus thickens the frame. */
  &:focus-visible {
    outline: none;

    &::before {
      inset: var(--spacing-1);
    }
  }
}

[data-theme='sword'] .filter-tag--selected {
  &::before {
    display: none;
  }

  &:focus-visible::before {
    display: block;
    background: var(--color-type-shade);
  }
}
</style>
