<script setup lang="ts">
import { computed } from 'vue'
import type { IconName } from '@/components/icons/AppIcon.vue'

const { name } = defineProps<{ name: IconName }>()

/** 8×8 bitmaps, one string per row: `#` is a filled pixel. */
const BITMAPS: Record<IconName, string[]> = {
  star: [
    '...##...',
    '...##...',
    '########',
    '.######.',
    '..####..',
    '.######.',
    '.##..##.',
    '##....##',
  ],
  sun: [
    '...##...',
    '.#....#.',
    '..####..',
    '#.####.#',
    '#.####.#',
    '..####..',
    '.#....#.',
    '...##...',
  ],
  moon: [
    '...###..',
    '..##....',
    '.##.....',
    '.##.....',
    '.##.....',
    '.##....#',
    '..##..##',
    '...####.',
  ],
  'sun-moon': [
    '..####..',
    '.#.####.',
    '#..#####',
    '#..#####',
    '#..#####',
    '#..#####',
    '.#.####.',
    '..####..',
  ],
  brush: [
    '......##',
    '.....###',
    '....###.',
    '...###..',
    '.####...',
    '####....',
    '###.....',
    '##......',
  ],
  'chevron-down': [
    '........',
    '##....##',
    '.##..##.',
    '..####..',
    '...##...',
    '........',
    '........',
    '........',
  ],
  check: [
    '........',
    '......##',
    '.....##.',
    '##..##..',
    '.####...',
    '..##....',
    '........',
    '........',
  ],
  plus: [
    '...##...',
    '...##...',
    '...##...',
    '########',
    '########',
    '...##...',
    '...##...',
    '...##...',
  ],
  minus: [
    '........',
    '........',
    '........',
    '########',
    '########',
    '........',
    '........',
    '........',
  ],
  x: [
    '##....##',
    '.##..##.',
    '..####..',
    '...##...',
    '...##...',
    '..####..',
    '.##..##.',
    '##....##',
  ],
}

/** One path for the whole bitmap: a rectangle per run of filled pixels in a row. */
const path = computed(() =>
  BITMAPS[name]
    .flatMap((row, y) =>
      [...row.matchAll(/#+/g)].map((run) => `M${run.index} ${y}h${run[0].length}v1h-${run[0].length}z`),
    )
    .join(''),
)
</script>

<template>
  <svg class="pixel-icon" viewBox="0 0 8 8" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">
    <path :d="path" />
  </svg>
</template>

<style scoped>
.pixel-icon {
  inline-size: 1rem; /* 16px, 2px per bitmap pixel */
  block-size: 1rem;
}
</style>
