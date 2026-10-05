<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, shallowRef } from 'vue'
import { pokemonService } from '@/api/pokemonService'
import AppButton from '@/components/AppButton.vue'
import AppNavbar from '@/components/AppNavbar.vue'
import PokemonCard from '@/components/PokemonCard.vue'
import PokemonModal from '@/components/pokemon-modal/PokemonModal.vue'
import TypeFilter from '@/components/TypeFilter.vue'
import { useFavorites } from '@/composables/useFavorites'
import { usePokemonList } from '@/composables/usePokemonList'
import type { Pokemon } from '@/types/pokeapi'

const { pokemon, loading, error, hasMore, loadMore } = usePokemonList()

const { isFavorite, toggle } = useFavorites()

const types = ref<string[]>([])
const selectedTypes = ref<string[]>([])
const selected = shallowRef<Pokemon | null>(null)
const origin = shallowRef<HTMLElement | null>(null)

function select(p: Pokemon, card: HTMLElement) {
  selected.value = p
  origin.value = card
}

// The filter only sees Pokémon that are already loaded: the list endpoint does
// not return types, so they come from each Pokémon's detail.
const visiblePokemon = computed(() =>
  selectedTypes.value.length === 0
    ? pokemon.value
    : pokemon.value.filter((p) =>
        p.types.some((slot) => selectedTypes.value.includes(slot.type.name)),
      ),
)

const controller = new AbortController()

onMounted(async () => {
  try {
    const list = await pokemonService.getTypes(controller.signal)
    types.value = list.map((type) => type.name)
  } catch (e) {
    if (!controller.signal.aborted) console.error(e)
  }
})

onUnmounted(() => controller.abort())
</script>

<template>
  <main class="app">
    <AppNavbar />
    <TypeFilter v-if="types.length" v-model="selectedTypes" :types="types" />

    <div class="grid">
      <PokemonCard
        v-for="p in visiblePokemon"
        :key="p.id"
        :pokemon="p"
        :favorite="isFavorite(p.id)"
        :hidden="selected?.id === p.id"
        @select="select(p, $event)"
        @toggle-favorite="toggle(p.id)"
      />
    </div>

    <p v-if="selectedTypes.length && !visiblePokemon.length && !loading" class="message">
      No loaded Pokémon match the selected types.
      <template v-if="hasMore">Load more to keep looking.</template>
    </p>
    <p v-if="error" class="message" role="alert">
      Could not load Pokémon. Try again.
    </p>

    <div v-if="hasMore" class="load-more">
      <AppButton :disabled="loading" @click="loadMore">
        Load More Pokémon
      </AppButton>
    </div>
  </main>

  <PokemonModal
    v-if="selected && origin"
    :pokemon="selected"
    :origin="origin"
    @close="selected = null"
  />
</template>

<style scoped>
.app {
  @mixin container;
  display: flex;
  flex-direction: column;
  gap: 3.3125rem; /* 53px */
  padding-block: var(--spacing-8);
}

.grid {
  @mixin card-grid;
}

.message {
  color: var(--color-on-surface-muted);
  text-align: center;
}

.load-more {
  display: flex;
  justify-content: center;
}
</style>
