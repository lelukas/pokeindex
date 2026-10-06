import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { pokemonService } from '@/api/pokemonService'
import type { Pokemon, PokemonSpecies } from '@/types/pokeapi'

/**
 * What the About tab shows, as plain values: the Pokédex entry, the classification and the
 * rows of the training and physical tables. Each is empty or a dash while the species loads.
 */
export function usePokemonAbout(
  pokemon: MaybeRefOrGetter<Pokemon>,
  species: MaybeRefOrGetter<PokemonSpecies | null>,
) {
  // The API gives height in decimetres and weight in hectograms.
  const height = computed(() => `${toValue(pokemon).height / 10} m`)
  const weight = computed(() => `${toValue(pokemon).weight / 10} kg`)

  const description = computed(() => {
    const current = toValue(species)
    return current && pokemonService.getFlavorText(current)
  })
  const classification = computed(
    () => toValue(species)?.genera.find((g) => g.language.name === 'en')?.genus ?? null,
  )
  const training = computed(() => [
    { label: 'Base EXP', value: toValue(pokemon).base_experience ?? '—' },
    { label: 'Catch Rate', value: toValue(species)?.capture_rate ?? '—' },
    { label: 'Growth Rate', value: toValue(species)?.growth_rate.name.replaceAll('-', ' ') ?? '—' },
  ])
  const physical = computed(() => [
    { label: 'Height', value: height.value },
    { label: 'Weight', value: weight.value },
  ])

  return { description, classification, training, physical }
}
