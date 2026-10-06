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
        <span>{{ move.name.replaceAll('-', ' ') }}</span>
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
  gap: var(--spacing-3);
}

.title {
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);
  font-weight: var(--font-weight-medium);
}

.list {
  list-style: none;
}

.item {
  display: flex;
  justify-content: space-between;
  padding-block: var(--spacing-1);
  line-height: var(--line-height-md);

  &:not(:last-child) {
    border-block-end: var(--border-width-1) solid var(--color-line);
  }
}

.level,
.empty {
  color: var(--color-on-surface-muted);
}
</style>
