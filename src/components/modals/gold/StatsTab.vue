<script setup lang="ts">
import { MAX_STAT, useStatsProgress } from '@/components/modals/composables/useStatsProgress'
import type { Pokemon } from '@/types/pokeapi'

const { pokemon, play = true } = defineProps<{
  pokemon: Pokemon
  /** Fills the bars and counts the numbers up when it turns true, once. */
  play?: boolean
}>()

const { stats, progress, shown } = useStatsProgress(
  () => pokemon,
  () => play,
)
</script>

<template>
  <ul class="stats">
    <li v-for="(stat, i) in stats" :key="stat.key" class="row">
      <span class="label">{{ stat.label }}</span>
      <span class="value">{{ shown[i] }}</span>
      <div
        class="bar"
        role="progressbar"
        :aria-label="stat.label"
        :aria-valuenow="stat.value"
        aria-valuemin="0"
        :aria-valuemax="MAX_STAT"
      >
        <div
          class="fill"
          :style="{ 'inline-size': `${stat.percent}%`, transform: `scaleX(${progress[i]})` }"
        />
      </div>
    </li>

    <li class="row row--total">
      <span class="label">Total</span>
      <span class="value">{{ shown[stats.length] }}</span>
    </li>
  </ul>
</template>

<style scoped>
.stats {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  list-style: none;
}

/* Small screens: the bar goes under its label and number. */
.row {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: var(--spacing-2) var(--spacing-6);
  font-size: var(--font-size-lg);
  line-height: var(--line-height-lg);

  @media (--md) {
    grid-template-columns: 12.5rem 4.5rem 1fr; /* 200px, 72px */
  }
}

.value {
  font-variant-numeric: tabular-nums;
  text-align: end;
}

.bar {
  grid-column: 1 / -1;
  block-size: var(--spacing-3);
  overflow: hidden;
  background: var(--color-surface-muted);

  @media (--md) {
    grid-column: auto;
    block-size: var(--spacing-4);
  }
}

.fill {
  block-size: 100%;
  background: var(--color-ink);
  transform-origin: 0 50%;
}

.row--total {
  padding-block-start: var(--spacing-4);
  border-block-start: var(--border-width-1) solid var(--color-line-muted);

  @media (--md) {
    grid-template-columns: 12.5rem 4.5rem;
  }
}
</style>
