import type { PokemonTypeName } from '@/types/pokeapi'

const ICONS_URL =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/small'

/** PokéAPI type ids, which name the icon files. */
const TYPE_IDS: Record<PokemonTypeName, number> = {
  normal: 1,
  fighting: 2,
  flying: 3,
  poison: 4,
  ground: 5,
  rock: 6,
  bug: 7,
  ghost: 8,
  steel: 9,
  fire: 10,
  water: 11,
  grass: 12,
  electric: 13,
  psychic: 14,
  ice: 15,
  dragon: 16,
  dark: 17,
  fairy: 18,
}

/**
 * The Sword / Shield symbol of a type, as a CSS `url()`. Undefined for types the
 * game has no icon for (`stellar`, `unknown`).
 */
export function typeIconUrl(type: string) {
  const id = TYPE_IDS[type as PokemonTypeName]
  return id ? `url("${ICONS_URL}/${id}.png")` : undefined
}
