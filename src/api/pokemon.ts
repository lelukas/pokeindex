import type {
  Pokemon,
  PokemonList,
  PokemonSpecies,
  PokemonTypeDetail,
  TypeList,
} from '@/types/pokeapi'
import { get } from './client'

const SPRITES_URL =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'

// Types listed by /type that no Pokémon uses in the gallery.
const HIDDEN_TYPES = new Set(['stellar', 'unknown', 'shadow'])

export const DEFAULT_PAGE_SIZE = 40

export function getPokemonList(
  limit = DEFAULT_PAGE_SIZE,
  offset = 0,
  signal?: AbortSignal,
) {
  return get<PokemonList>(`/pokemon?limit=${limit}&offset=${offset}`, signal)
}

export function getPokemon(idOrName: number | string, signal?: AbortSignal) {
  return get<Pokemon>(`/pokemon/${idOrName}`, signal)
}

export function getPokemonSpecies(
  idOrName: number | string,
  signal?: AbortSignal,
) {
  return get<PokemonSpecies>(`/pokemon-species/${idOrName}`, signal)
}

export async function getTypes(signal?: AbortSignal) {
  const { results } = await get<TypeList>('/type', signal)
  return results.filter((type) => !HIDDEN_TYPES.has(type.name))
}

export function getPokemonByType(name: string, signal?: AbortSignal) {
  return get<PokemonTypeDetail>(`/type/${name}`, signal)
}

/** The list endpoint only returns name and url; the id is the last path segment. */
export function getIdFromUrl(url: string) {
  return Number(url.split('/').filter(Boolean).at(-1))
}

/** Artwork URL built from the id, so cards need no detail request to show an image. */
export function getArtworkUrl(id: number) {
  return `${SPRITES_URL}/other/official-artwork/${id}.png`
}

/** Latest English flavor text, with the API's line/form feeds collapsed to spaces. */
export function getFlavorText(species: PokemonSpecies, language = 'en') {
  const entry = species.flavor_text_entries
    .filter((e) => e.language.name === language)
    .at(-1)
  return entry?.flavor_text.replace(/[\n\f]+/g, ' ') ?? null
}
