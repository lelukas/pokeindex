<script setup lang="ts">
import { MAX_STAT, useStatsProgress } from '@/components/modals/composables/useStatsProgress'
import type { Pokemon } from '@/types/pokeapi'

const { pokemon, play = false } = defineProps<{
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
  <div class="stats">
    <div v-for="(stat, i) in stats" :key="stat.key" class="row">
      <span class="label">{{ stat.label }}</span>
      <div class="meter">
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
        <span class="value">{{ shown[i] }}</span>
      </div>
    </div>

    <div class="row row--total">
      <span class="label">Total</span>
      <div class="meter">
        <span class="value">{{ shown[stats.length] }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* A table: the labels are the first column, on the page's gray, and the bars the second, on white. */
.stats {
  display: flex;
  flex-direction: column;
}

.row {
  display: grid;
  grid-template-columns: 8rem 1fr;
  font-size: var(--font-size-sm);
  line-height: var(--line-height-sm);
  font-weight: var(--font-weight-medium);
}

.label {
  display: flex;
  align-items: center;
  padding: var(--spacing-3) var(--spacing-4);
  border-block-end: var(--border-width-2) solid var(--color-line-muted);
}

.meter {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-3) var(--spacing-4);
  background: var(--color-surface);
}

.bar {
  flex: 1;
  block-size: var(--spacing-2);
  overflow: hidden;
  background: var(--color-surface-muted);
}

.fill {
  block-size: 100%;
  background: var(--color-ink);
  transform-origin: 0 50%;
}

.value {
  min-inline-size: 2rem;
  font-variant-numeric: tabular-nums;
  text-align: end;
}

.row--total {
  .label {
    border: 0;
  }

  .meter {
    justify-content: flex-end;
  }
}
</style>
