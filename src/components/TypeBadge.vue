<script setup lang="ts">
import { typeIconUrl } from '@/utils/typeIcon'

const { type, size = 'sm' } = defineProps<{
  /** PokéAPI type name. Sets the label and the color (`--type-<name>`). */
  type: string
  size?: 'sm' | 'md'
}>()
</script>

<template>
  <span
    class="type-badge"
    :class="`type-badge--${size}`"
    :style="{
      background: `var(--type-${type}, var(--color-on-surface-muted))`,
      '--type-icon': typeIconUrl(type),
    }"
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

[data-theme='sword'] .type-badge {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  block-size: var(--block-size-sm);
  padding-inline: 2.25rem 0.625rem;
  border: 0;
  border-radius: 0;
  text-transform: uppercase;

  /* The darker half on the right, cut at a slant. */
  &::before {
    content: '';
    position: absolute;
    z-index: -1;
    inset-block: 0;
    inset-inline: 1.5rem 0;
    background: var(--color-type-shade);
    clip-path: polygon(var(--slant-sm) 0, 100% 0, 100% 100%, 0 100%);
  }

  &::after {
    content: '';
    position: absolute;
    inset-block-start: 50%;
    inset-inline-start: 0.125rem;
    inline-size: 1.25rem; /* 20px */
    block-size: 1.25rem;
    background: var(--type-icon) center / contain no-repeat;
    transform: translateY(-50%);
  }
}

[data-theme='sword'] .type-badge--md {
  block-size: var(--block-size-md);
  padding-inline-start: 2.75rem;

  &::before {
    inset-inline-start: 2rem;
    clip-path: polygon(var(--slant-md) 0, 100% 0, 100% 100%, 0 100%);
  }

  &::after {
    inline-size: 1.75rem; /* 28px */
    block-size: 1.75rem;
  }
}

[data-theme='gold'] .type-badge {
  padding-inline: var(--spacing-1-5);
  text-transform: uppercase;
}
</style>
