import { pokemonService } from '@/api/pokemonService'
import { useTheme } from '@/composables/useTheme'
import type { Pokemon } from '@/types/pokeapi'

/**
 * The picture of a Pokémon for the active theme: the pixel sprite in Gold, the official
 * artwork everywhere else. Both functions read the theme when called, so a template that
 * calls them updates when the theme changes.
 */
export function usePokemonImage() {
  const { theme } = useTheme()

  /** From a loaded Pokémon. In Gold, falls back to the default front sprite past Gen II. */
  function imageOf(pokemon: Pokemon) {
    if (theme.value === 'gold') {
      return (
        pokemon.sprites.versions['generation-ii'].gold.front_default ??
        pokemon.sprites.front_default
      )
    }
    return pokemon.sprites.other['official-artwork'].front_default
  }

  /** From the id alone, for the evolutions, which have no detail loaded. */
  function imageById(id: number) {
    return theme.value === 'gold' ? pokemonService.getSpriteUrl(id) : pokemonService.getArtworkUrl(id)
  }

  return { imageOf, imageById }
}
