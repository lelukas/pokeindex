import { onUnmounted, ref, shallowRef } from 'vue'
import { DEFAULT_PAGE_SIZE, pokemonService } from '@/api/pokemonService'
import type { Pokemon } from '@/types/pokeapi'

/**
 * Paginated Pokémon with their details. Each page is one list request plus one
 * detail request per item, run in parallel. Loads the first page on creation.
 */
export function usePokemonList(pageSize = DEFAULT_PAGE_SIZE) {
  // Details are large objects, so skip deep reactivity.
  const pokemon = shallowRef<Pokemon[]>([])
  const loading = ref(false)
  const error = ref<Error | null>(null)
  const hasMore = ref(true)

  const controller = new AbortController()
  let offset = 0

  /** Loads the next page. After an error, calling it again retries the same page. */
  async function loadMore() {
    if (loading.value || !hasMore.value) return

    loading.value = true
    error.value = null
    try {
      const { signal } = controller
      const page = await pokemonService.getList(pageSize, offset, signal)
      const details = await Promise.all(
        page.results.map((item) => pokemonService.getDetail(item.name, signal)),
      )
      // The offset and the list only change once the whole page has loaded.
      pokemon.value = [...pokemon.value, ...details]
      offset += page.results.length
      hasMore.value = page.next !== null
    } catch (e) {
      if (!controller.signal.aborted) {
        error.value = e instanceof Error ? e : new Error(String(e))
      }
    } finally {
      loading.value = false
    }
  }

  onUnmounted(() => controller.abort())

  loadMore()

  return { pokemon, loading, error, hasMore, loadMore }
}
