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
/* A table: the move names are the first column, on the page's gray, and the levels the second, on white. */
.title {
  padding: var(--spacing-3) var(--spacing-4);
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);
  font-weight: var(--font-weight-medium);
}

.list {
  display: flex;
  flex-direction: column;
  list-style: none;
}

.item {
  display: grid;
  grid-template-columns: 30% 1fr;
  font-size: var(--font-size-sm);
  line-height: var(--line-height-md);
  text-transform: capitalize;

  > span {
    padding: var(--spacing-3) var(--spacing-4);
  }
}

.name {
  border-block-end: var(--border-width-2) solid var(--color-line-muted);
}

.level {
  background: var(--color-surface);
  text-align: end;
}

.empty {
  padding: var(--spacing-3) var(--spacing-4);
}
</style>
