<script setup lang="ts">
import { computed } from 'vue'
import { pokemonService } from '@/api/pokemonService'
import type { Pokemon } from '@/types/pokeapi'

const { pokemon } = defineProps<{ pokemon: Pokemon }>()

const moves = computed(() => pokemonService.getLevelUpMoves(pokemon))
</script>

<template>
  <div class="moves">
    <h3 class="title">Level-up Moves</h3>
    <ul v-if="moves.length" class="list">
      <li v-for="move in moves" :key="`${move.level}-${move.name}`" class="item">
        <span class="name">{{ move.name.replaceAll('-', ' ') }}</span>
        <span class="level">Level {{ move.level }}</span>
      </li>
    </ul>
    <p v-else class="empty">No level-up moves.</p>
  </div>
</template>

<style scoped>
.moves {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.title {
  color: var(--color-on-surface-muted);
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);
  font-weight: var(--font-weight-regular);
}

.list {
  list-style: none;
}

.item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-4);
  min-block-size: 2.75rem; /* 44px */
  border-block-end: var(--border-width-1) solid var(--color-line-muted);
}

.name {
  font-size: var(--font-size-lg);
  line-height: var(--line-height-lg);
  text-transform: capitalize;
}

.level,
.empty {
  color: var(--color-on-surface-muted);
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);
  white-space: nowrap;

  @media (--md) {
    font-size: var(--font-size-lg);
    line-height: var(--line-height-lg);
  }
}
</style>
