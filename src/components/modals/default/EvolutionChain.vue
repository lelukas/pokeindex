<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { pokemonService } from '@/api/pokemonService'
import type { EvolutionNode } from '@/components/modals/composables/usePokemonExtras'

defineProps<{ evolutions: EvolutionNode[] }>()
</script>

<template>
  <ol class="chain">
    <template v-for="step in evolutions" :key="step.id">
      <li v-if="step.condition" class="condition">
        <ArrowRight class="arrow" aria-hidden="true" />
        <span>{{ step.condition }}</span>
      </li>
      <li class="step">
        <span class="name">{{ step.name }}</span>
        <span class="types" aria-hidden="true">
          <span
            v-for="type in step.types"
            :key="type"
            class="dot"
            :style="{ background: `var(--type-${type}, var(--color-on-surface-muted))` }"
          />
        </span>
        <img
          :src="pokemonService.getArtworkUrl(step.id)"
          :alt="step.name"
          width="64"
          height="64"
          loading="lazy"
        />
      </li>
    </template>
  </ol>
</template>

<style scoped>
.chain {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  align-self: stretch;
  gap: var(--spacing-2);
  list-style: none;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-1);
  inline-size: 5rem; /* 80px */
  padding-block: var(--spacing-2);
  border-radius: var(--radius-md);
}

.name {
  font-size: var(--font-size-xs);
  line-height: var(--line-height-xs);
  font-weight: var(--font-weight-medium);
  text-transform: capitalize;
}

.types {
  display: flex;
  gap: var(--spacing-1);
  block-size: var(--spacing-2);
}

.dot {
  inline-size: var(--spacing-2);
  block-size: var(--spacing-2);
  border-radius: var(--radius-full);
}

.step img {
  inline-size: 4rem; /* 64px */
  block-size: 4rem;
  object-fit: contain;
}

.condition {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-inline: var(--spacing-1);
  color: var(--color-on-surface-muted);
  font-size: var(--font-size-xs);
  line-height: var(--line-height-xs);
  text-align: center;
  text-transform: capitalize;
}

.arrow {
  font-size: var(--font-size-xl);
}

[data-theme='sword'] .chain {
  padding: var(--spacing-3) var(--spacing-4);
  background: var(--color-surface);
}
</style>
