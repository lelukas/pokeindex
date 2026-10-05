import { computed, onUnmounted, ref, shallowRef, watch, type Ref } from 'vue'
import { pokemonService } from '@/api/pokemonService'
import { useFavorites } from '@/composables/useFavorites'
import type { Pokemon } from '@/types/pokeapi'

/**
 * The favorites as full Pokémon, in the order they were added. Reuses what the
 * grid already loaded and fetches the rest, since only ids are persisted.
 * Fetches only while `active` is true.
 */
export function useFavoritePokemon(loaded: Ref<Pokemon[]>, active: Ref<boolean>) {
  const { ids } = useFavorites()
  const fetched = shallowRef(new Map<number, Pokemon>())
  const loading = ref(false)
  const error = ref<Error | null>(null)

  const controller = new AbortController()
  const pending = new Set<number>()

  const pokemon = computed(() => {
    const known = new Map(loaded.value.map((p) => [p.id, p]))
    return ids.value.flatMap((id) => {
      const found = known.get(id) ?? fetched.value.get(id)
      return found ? [found] : []
    })
  })

  async function fetchMissing() {
    const known = new Set(loaded.value.map((p) => p.id))
    const missing = ids.value.filter(
      (id) => !known.has(id) && !fetched.value.has(id) && !pending.has(id),
    )
    if (!missing.length) return

    missing.forEach((id) => pending.add(id))
    loading.value = true
    error.value = null
    try {
      const details = await Promise.all(
        missing.map((id) => pokemonService.getDetail(id, controller.signal)),
      )
      fetched.value = new Map([...fetched.value, ...details.map((p) => [p.id, p] as const)])
    } catch (e) {
      if (!controller.signal.aborted) {
        error.value = e instanceof Error ? e : new Error(String(e))
      }
    } finally {
      missing.forEach((id) => pending.delete(id))
      loading.value = pending.size > 0
    }
  }

  onUnmounted(() => controller.abort())

  watch([ids, active], () => active.value && fetchMissing(), { immediate: true })

  return { pokemon, loading, error }
}
