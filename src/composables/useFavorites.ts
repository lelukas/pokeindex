import { computed, readonly, ref, watch } from 'vue'

const STORAGE_KEY = 'pokeindex:favorites'

function load(): number[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed.filter((id) => Number.isInteger(id)) : []
  } catch {
    return []
  }
}

/** Module scope: every `useFavorites()` call shares this state, like a Pinia store. */
const ids = ref<number[]>(load())
const idSet = computed(() => new Set(ids.value))

watch(ids, (value) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  } catch {
    // Storage full or blocked: favorites still work for this session.
  }
})

/**
 * Favorite Pokémon ids, in the order they were added, persisted in localStorage.
 * Only ids are stored: the details are large, and come from the API when needed.
 */
export function useFavorites() {
  function isFavorite(id: number) {
    return idSet.value.has(id)
  }

  function add(id: number) {
    if (!isFavorite(id)) ids.value = [...ids.value, id]
  }

  function remove(id: number) {
    ids.value = ids.value.filter((favorite) => favorite !== id)
  }

  /** Adds the Pokémon, or removes it when it is already a favorite. */
  function toggle(id: number) {
    if (isFavorite(id)) remove(id)
    else add(id)
  }

  return { ids: readonly(ids), isFavorite, add, remove, toggle }
}
