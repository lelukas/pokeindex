import { ref, shallowRef, watch, type Ref } from 'vue'
import { pokemonService, type EvolutionStep } from '@/api/pokemonService'
import type { Pokemon, PokemonSpecies, PokemonTypeName } from '@/types/pokeapi'

export interface EvolutionNode extends EvolutionStep {
  types: PokemonTypeName[]
}

/**
 * What the About tab needs beyond the Pokémon detail: its species and evolution
 * chain, plus the types of each evolution for the dots. Reloads when the Pokémon changes.
 */
export function usePokemonExtras(pokemon: Ref<Pokemon>) {
  const species = shallowRef<PokemonSpecies | null>(null)
  const evolutions = shallowRef<EvolutionNode[]>([])
  const loading = ref(true)
  const error = ref<Error | null>(null)

  watch(
    pokemon,
    async (current, _previous, onCleanup) => {
      const controller = new AbortController()
      onCleanup(() => controller.abort())
      const { signal } = controller

      loading.value = true
      error.value = null
      species.value = null
      evolutions.value = []
      try {
        const loaded = await pokemonService.getSpecies(current.species.name, signal)
        const { chain } = await pokemonService.getEvolutionChain(
          loaded.evolution_chain.url,
          signal,
        )
        const steps = pokemonService.flattenEvolutions(chain)
        // Types are decoration, so a failed lookup should not hide the chain.
        const nodes = await Promise.all(
          steps.map(async (step) => {
            const types = await pokemonService
              .getDetail(step.id, signal)
              .then((detail) => detail.types.map((slot) => slot.type.name))
              .catch(() => [])
            return { ...step, types }
          }),
        )
        species.value = loaded
        evolutions.value = nodes
      } catch (e) {
        if (!signal.aborted) error.value = e instanceof Error ? e : new Error(String(e))
      } finally {
        if (!signal.aborted) loading.value = false
      }
    },
    { immediate: true },
  )

  return { species, evolutions, loading, error }
}
