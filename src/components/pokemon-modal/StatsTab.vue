<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import type { Pokemon, StatName } from '@/types/pokeapi'
import { cubicBezier } from '@/utils/cubicBezier'

const { pokemon, play = false } = defineProps<{
  pokemon: Pokemon
  /** Fills the bars and counts the numbers up when it turns true, once. */
  play?: boolean
}>()

/** Delay between one row starting and the next. */
const STAGGER = 100
/** How long each row takes to fill. */
const DURATION = 500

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

/** The six stats, then the total as the last row. */
const values = computed(() => [...stats.value.map((s) => s.value), total.value])

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
const progress = ref<number[]>(values.value.map(() => (play || reducedMotion ? 1 : 0)))
const shown = computed(() => values.value.map((v, i) => Math.round(v * (progress.value[i] ?? 1))))
let frame = 0

const ease = cubicBezier(0.07, 0.34, 0.14, 1)

function start() {
  if (reducedMotion) return
  const rows = values.value.length
  const end = (rows - 1) * STAGGER + DURATION
  let begin: number | undefined

  const tick = (now: number) => {
    begin ??= now
    const elapsed = now - begin
    progress.value = values.value.map((_, i) =>
      ease(Math.min(Math.max((elapsed - i * STAGGER) / DURATION, 0), 1)),
    )
    if (elapsed < end) frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
}

watch(
  () => play,
  (value) => value && start(),
)
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <div class="stats">
    <div v-for="(stat, i) in stats" :key="stat.key" class="stat">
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

    <div class="total">
      <span class="label">Total</span>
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
  display: grid;
  grid-template-columns: 1fr auto;
  gap: var(--spacing-1);
  font-size: var(--font-size-sm);
  line-height: var(--line-height-sm);
  font-weight: var(--font-weight-medium);
}

/* The bar and the number are the stat's own grid items: the label and number share the first row. */
.meter {
  display: contents;
}

.value {
  grid-row: 1;
  grid-column: 2;
  font-variant-numeric: tabular-nums;
}

.bar {
  grid-row: 2;
  grid-column: 1 / -1;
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

.total {
  display: flex;
  justify-content: space-between;
  padding-block-start: var(--spacing-4);
  border-block-start: var(--border-width-1) solid var(--color-line);
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);
  font-weight: var(--font-weight-medium);
}

/* Sword: a table. The labels are the first column, on the page's gray, and the bars the second, on white. */
[data-theme='sword'] .stats {
  gap: 0;
}

[data-theme='sword'] .stat,
[data-theme='sword'] .total {
  grid-template-columns: 8rem 1fr;
  display: grid;
  gap: 0;
  padding: 0;
  border: 0;
  font-size: var(--font-size-sm);
}

[data-theme='sword'] .label,
[data-theme='sword'] .total .value {
  display: flex;
  align-items: center;
  padding: var(--spacing-3) var(--spacing-4);
}

[data-theme='sword'] .stat .label {
  border-block-end: var(--border-width-2) solid var(--color-line-muted);
}

[data-theme='sword'] .meter {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-3) var(--spacing-4);
  background: var(--color-surface);
}

[data-theme='sword'] .bar {
  flex: 1;
  border-radius: 0;
}

[data-theme='sword'] .meter .value {
  min-inline-size: 2rem;
  text-align: end;
}

[data-theme='sword'] .total .value {
  justify-content: flex-end;
  background: var(--color-surface);
}
</style>
