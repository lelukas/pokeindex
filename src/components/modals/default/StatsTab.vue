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
    <div v-for="(stat, i) in stats" :key="stat.key" class="stat">
      <div class="row">
        <span>{{ stat.label }}</span>
        <span class="value">{{ shown[i] }}</span>
      </div>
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
    </div>

    <div class="total">
      <span>Total</span>
      <span class="value">{{ shown[stats.length] }}</span>
    </div>
  </div>
</template>

<style scoped>
.stats {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.stat {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-1);
}

.row {
  display: flex;
  justify-content: space-between;
  font-size: var(--font-size-sm);
  line-height: var(--line-height-sm);
  font-weight: var(--font-weight-medium);
}

.bar {
  block-size: var(--spacing-2);
  overflow: hidden;
  border-radius: var(--radius-full);
  background: var(--color-surface-muted);
}

.fill {
  block-size: 100%;
  background: var(--color-ink);
  transform-origin: 0 50%;
}

.value {
  font-variant-numeric: tabular-nums;
}

.total {
  display: flex;
  justify-content: space-between;
  padding-block-start: var(--spacing-4);
  border-block-start: var(--border-width-1) solid var(--color-line);
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);
  font-weight: var(--font-weight-medium);
}
</style>
