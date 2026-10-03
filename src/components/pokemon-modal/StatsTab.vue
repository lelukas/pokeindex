<script setup lang="ts">
import { computed } from 'vue'
import type { Pokemon, StatName } from '@/types/pokeapi'

const { pokemon } = defineProps<{ pokemon: Pokemon }>()

const LABELS: Record<StatName, string> = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
}

// Highest base stat in the games (Blissey's HP), so a full bar means the cap.
const MAX_STAT = 255

const stats = computed(() =>
  pokemon.stats.map((s) => ({
    key: s.stat.name,
    label: LABELS[s.stat.name],
    value: s.base_stat,
    percent: Math.min(s.base_stat / MAX_STAT, 1) * 100,
  })),
)
const total = computed(() => stats.value.reduce((sum, s) => sum + s.value, 0))
</script>

<template>
  <div class="stats">
    <div v-for="stat in stats" :key="stat.key" class="stat">
      <div class="row">
        <span>{{ stat.label }}</span>
        <span>{{ stat.value }}</span>
      </div>
      <div
        class="bar"
        role="progressbar"
        :aria-label="stat.label"
        :aria-valuenow="stat.value"
        aria-valuemin="0"
        :aria-valuemax="MAX_STAT"
      >
        <div class="fill" :style="{ 'inline-size': `${stat.percent}%` }" />
      </div>
    </div>

    <div class="total">
      <span>Total</span>
      <span>{{ total }}</span>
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
