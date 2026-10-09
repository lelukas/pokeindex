<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, shallowRef } from 'vue'
import { pokemonService } from '@/api/pokemonService'
import AppButton from '@/components/AppButton.vue'
import AppNavbar from '@/components/AppNavbar.vue'
import FavoriteRow from '@/components/FavoriteRow.vue'
import PokemonModal from '@/components/modals/PokemonModal.vue'
import PokemonCard from '@/components/PokemonCard.vue'
import TypeFilter from '@/components/TypeFilter.vue'
import { useFavicon } from '@/composables/useFavicon'
import { useFavoritePokemon } from '@/composables/useFavoritePokemon'
import { useFavorites } from '@/composables/useFavorites'
import { usePokemonList } from '@/composables/usePokemonList'
import { useTheme } from '@/composables/useTheme'
import type { Pokemon } from '@/types/pokeapi'

useFavicon()

const { pokemon, loading, error, hasMore, loadMore } = usePokemonList()
const { theme } = useTheme()
/** The default modal flips out of the card, so the card hides. The others open over the page. */
const flips = computed(() => theme.value === 'default')

const { ids: favoriteIds, isFavorite, toggle, remove } = useFavorites()
const showingFavorites = ref(false)
const {
  pokemon: favorites,
  loading: favoritesLoading,
  error: favoritesError,
} = useFavoritePokemon(pokemon, showingFavorites)

const types = ref<string[]>([])
const selectedTypes = ref<string[]>([])
const selected = shallowRef<Pokemon | null>(null)
const origin = shallowRef<HTMLElement | null>(null)

function select(p: Pokemon, card: HTMLElement) {
  selected.value = p
  origin.value = card
}

function matchesSelectedTypes(p: Pokemon) {
  return (
    selectedTypes.value.length === 0 ||
    p.types.some((slot) => selectedTypes.value.includes(slot.type.name))
  )
}

// The filter only sees Pokémon that are already loaded: the list endpoint does
// not return types, so they come from each Pokémon's detail.
const visiblePokemon = computed(() => pokemon.value.filter(matchesSelectedTypes))
const visibleFavorites = computed(() => favorites.value.filter(matchesSelectedTypes))

const controller = new AbortController()

/** Loads the Gold font once the app is up, so it is ready by the time the theme is picked. */
async function preloadGoldFont() {
  await Promise.all([
    import('@fontsource/silkscreen/400.css'),
    import('@fontsource/silkscreen/700.css'),
  ])
  await Promise.all([
    document.fonts.load('400 1em Silkscreen'),
    document.fonts.load('700 1em Silkscreen'),
  ])
}

onMounted(async () => {
  preloadGoldFont().catch(console.error)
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
    <AppNavbar :showing-favorites="showingFavorites" @toggle-favorites="showingFavorites = !showingFavorites" />

    <TypeFilter v-if="types.length" v-model="selectedTypes" :types="types" />

    <template v-if="!showingFavorites">
      <div class="grid">
        <PokemonCard
          v-for="p in visiblePokemon"
          :key="p.id"
          :pokemon="p"
          :favorite="isFavorite(p.id)"
          :hidden="flips && selected?.id === p.id"
          @select="select(p, $event)"
          @toggle-favorite="toggle(p.id)"
        />
      </div>

      <p v-if="selectedTypes.length && !visiblePokemon.length && !loading" class="message">
        No Pokémons found for the selected types.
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
    </template>

    <template v-else>
      <div v-if="favoriteIds.length" class="list">
        <FavoriteRow
          v-for="p in visibleFavorites"
          :key="p.id"
          :pokemon="p"
          :hidden="flips && selected?.id === p.id"
          @select="select(p, $event)"
          @remove="remove(p.id)"
        />
      </div>

      <p
        v-if="favoriteIds.length && selectedTypes.length && !visibleFavorites.length && !favoritesLoading"
        class="message"
      >
        No Pokémons found for the selected types.
      </p>
      <p v-if="favoritesLoading" class="message">Loading favorites…</p>
      <p v-if="favoritesError" class="message" role="alert">
        Could not load some favorites. Try again.
      </p>

      <div v-if="!favoriteIds.length" class="empty">
        <p class="message">You have no favorite Pokémon yet.</p>
        <AppButton @click="showingFavorites = false">See All Pokémons</AppButton>
      </div>
    </template>
  </main>

  <PokemonModal
    v-if="selected && origin"
    :pokemon="selected"
    :origin="origin"
    :variant="showingFavorites ? 'row' : 'card'"
    @close="selected = null"
  />
</template>

<style scoped>
.app {
  @mixin container;
  display: flex;
  flex-direction: column;
  gap: 3.3125rem; /* 53px */
  min-block-size: 100dvh;
  padding-block: var(--spacing-8);
}

.grid {
  @mixin card-grid;
}

.list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-4);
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
