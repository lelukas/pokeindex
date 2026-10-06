import { computed, onBeforeUnmount, ref, toValue, watch, type MaybeRefOrGetter } from 'vue'
import type { Pokemon, StatName } from '@/types/pokeapi'
import { cubicBezier } from '@/utils/cubicBezier'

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

/** Highest base stat in the games (Blissey's HP), so a full bar means the cap. */
export const MAX_STAT = 255

const ease = cubicBezier(0.07, 0.34, 0.14, 1)

/**
 * The stats of a Pokémon and the progress of their fill. When `play` turns true the bars
 * fill and the numbers count up, once, one row after the other: the six stats, then the total.
 * `progress` is each row's 0 to 1 fill and `shown` its number so far, the total last.
 */
export function useStatsProgress(pokemon: MaybeRefOrGetter<Pokemon>, play: MaybeRefOrGetter<boolean>) {
  const stats = computed(() =>
    toValue(pokemon).stats.map((s) => ({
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
  const progress = ref<number[]>(values.value.map(() => (toValue(play) || reducedMotion ? 1 : 0)))
  const shown = computed(() => values.value.map((v, i) => Math.round(v * (progress.value[i] ?? 1))))
  let frame = 0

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
    () => toValue(play),
    (value) => value && start(),
  )
  onBeforeUnmount(() => cancelAnimationFrame(frame))

  return { stats, progress, shown }
}
