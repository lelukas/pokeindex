<script setup lang="ts">
import { typeIconUrl } from '@/utils/typeIcon'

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
    :style="{
      '--tag-color': `var(--type-${type}, var(--color-on-surface-muted))`,
      '--type-icon': typeIconUrl(type),
    }"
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
  --cut: var(--slant-md);
  --piece: 2rem;
  --tone: color-mix(in srgb, var(--tag-color), black calc(var(--color-shade-alpha) * 100%));

  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  block-size: var(--block-size-md);
  padding-block: 0;
  padding-inline: 2.75rem 0.625rem;
  border: var(--border-width-2) solid var(--tone);
  border-radius: 0;
  color: var(--color-on-canvas);
  text-transform: uppercase;

  &::before,
  &::after {
    content: '';
    position: absolute;
    z-index: -1;
    inset: calc(-1 * var(--border-width-2));
  }

  &::before {
    background:
      var(--type-icon, none) 0.25rem center / 1.5rem no-repeat,
      var(--tag-color);
    clip-path: polygon(0 0, calc(var(--piece) + var(--cut)) 0, var(--piece) 100%, 0 100%);
  }

  &::after {
    background: var(--tone);
    clip-path: polygon(
      calc(var(--piece) + var(--cut)) 0,
      calc(var(--piece) + var(--cut) + var(--border-width-2)) 0,
      calc(var(--piece) + var(--border-width-2)) 100%,
      var(--piece) 100%
    );
  }
}

[data-theme='sword'] .filter-tag--selected {
  border-color: var(--tag-color);
  background: var(--tag-color);
  color: var(--color-on-type);

  &::before {
    background: var(--color-type-shade);
    clip-path: polygon(calc(var(--piece) + var(--cut)) 0, 100% 0, 100% 100%, var(--piece) 100%);
  }

  &::after {
    background: var(--type-icon, none) 0.25rem center / 1.5rem no-repeat;
    clip-path: none;
  }
}

[data-theme='gold'] .filter-tag {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  text-transform: uppercase;

  &:hover:not(.filter-tag--selected) {
    background: var(--color-surface-muted);
  }
}

[data-theme='gold'] .filter-tag--selected::before {
  content: '';
  border-block: 5px solid transparent;
  border-inline-start: 8px solid currentColor;
}
</style>
