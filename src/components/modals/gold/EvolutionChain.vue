<script setup lang="ts">
import type { EvolutionNode } from '@/components/modals/composables/usePokemonExtras'
import TypeBadge from '@/components/TypeBadge.vue'
import { usePokemonImage } from '@/composables/usePokemonImage'

defineProps<{ evolutions: EvolutionNode[] }>()

const { imageById } = usePokemonImage()
</script>

<template>
  <ol class="chain">
    <template v-for="step in evolutions" :key="step.id">
      <li v-if="step.condition" class="condition">{{ step.condition }}</li>
      <li class="step">
        <span class="name">{{ step.name }}</span>
        <span class="types">
          <TypeBadge v-for="type in step.types" :key="type" :type="type" />
        </span>
        <img class="sprite" :src="imageById(step.id)" :alt="step.name" width="80" height="80" loading="lazy" />
      </li>
    </template>
  </ol>
</template>

<style scoped>
/* Small screens: a column, each step with its sprite beside the name. */
.chain {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-1);
  list-style: none;

  @media (--md) {
    flex-flow: row wrap;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-4);
  }
}

.step {
  display: grid;
  grid-template-areas:
    'sprite name'
    'sprite types';
  grid-template-columns: auto 1fr;
  align-content: center;
  align-items: center;
  justify-items: start;
  gap: var(--spacing-1) var(--spacing-4);

  @media (--md) {
    grid-template-areas:
      'name'
      'types'
      'sprite';
    grid-template-columns: 1fr;
    justify-items: center;
    min-inline-size: 10rem; /* 160px */
  }
}

.name {
  grid-area: name;
  font-size: var(--font-size-lg);
  line-height: var(--line-height-lg);
  font-weight: var(--font-weight-semibold);
  text-transform: capitalize;
}

.types {
  display: flex;
  grid-area: types;
  gap: var(--spacing-2);
}

/* A whole multiple of the 40px Gen II sprites: 2x, then 3x. */
.sprite {
  grid-area: sprite;
  inline-size: 5rem;
  block-size: 5rem;
  object-fit: contain;

  @media (--md) {
    inline-size: 7.5rem;
    block-size: 7.5rem;
  }
}

/* The arrow towards the next step, pointing down in the column and right in the row. */
.condition {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-1);
  padding-inline: var(--spacing-2);
  color: var(--color-on-surface-muted);
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);
  text-align: center;

  &::before {
    content: '';
    border-inline: 6px solid transparent;
    border-block-start: 8px solid var(--color-on-surface);
  }

  @media (--md) {
    &::before {
      border-inline: 0;
      border-inline-start: 8px solid var(--color-on-surface);
      border-block: 6px solid transparent;
    }
  }
}
</style>
