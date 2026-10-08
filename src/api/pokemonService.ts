import type {
  ChainLink,
  EvolutionChain,
  EvolutionDetail,
  Pokemon,
  PokemonList,
  PokemonSpecies,
  TypeList,
} from '@/types/pokeapi'
import { get } from './client'

const SPRITES_URL =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'

// Types listed by /type that no Pokémon uses in the gallery.
const HIDDEN_TYPES = new Set(['stellar', 'unknown', 'shadow'])

export const DEFAULT_PAGE_SIZE = 40

/** The last Pokémon with a sprite in the Gen II games. */
const LAST_GEN_II_ID = 251

export interface LevelUpMove {
  name: string
  level: number
}

export interface EvolutionStep {
  /** Pokémon id, which equals the species id for the default forms. */
  id: number
  name: string
  /** What leads here from the previous step, e.g. `Lv. 16`. Null for the first. */
  condition: string | null
}

const toWords = (slug: string) => slug.replaceAll('-', ' ')

function describeEvolution(detail: EvolutionDetail | undefined) {
  if (!detail) return null
  if (detail.min_level !== null) return `Lv. ${detail.min_level}`
  return toWords((detail.item ?? detail.trigger).name)
}

export const pokemonService = {
  getList(limit = DEFAULT_PAGE_SIZE, offset = 0, signal?: AbortSignal) {
    return get<PokemonList>(`/pokemon?limit=${limit}&offset=${offset}`, signal)
  },

  getDetail(idOrName: number | string, signal?: AbortSignal) {
    return get<Pokemon>(`/pokemon/${idOrName}`, signal)
  },

  getSpecies(idOrName: number | string, signal?: AbortSignal) {
    return get<PokemonSpecies>(`/pokemon-species/${idOrName}`, signal)
  },

  /** Follows an absolute API URL, such as the `evolution_chain` of a species. */
  getEvolutionChain(url: string, signal?: AbortSignal) {
    return get<EvolutionChain>(url.replace(/^.*\/api\/v2/, ''), signal)
  },

  async getTypes(signal?: AbortSignal) {
    // The API pages /type with a default limit of 20, but there are 21 types.
    const { results } = await get<TypeList>('/type?limit=100', signal)
    return results.filter((type) => !HIDDEN_TYPES.has(type.name))
  },

  /** The list endpoint only returns name and url; the id is the last path segment. */
  getIdFromUrl(url: string) {
    return Number(url.split('/').filter(Boolean).at(-1))
  },

  /** Artwork URL built from the id, so cards need no detail request to show an image. */
  getArtworkUrl(id: number) {
    return `${SPRITES_URL}/other/official-artwork/${id}.png`
  },

  /**
   * Pixel sprite built from the id: the Gold version for the Gen II Pokémon, the default
   * front sprite for the ones after them.
   */
  getSpriteUrl(id: number) {
    return id <= LAST_GEN_II_ID
      ? `${SPRITES_URL}/versions/generation-ii/gold/${id}.png`
      : `${SPRITES_URL}/${id}.png`
  },

  /** Latest English flavor text, with the API's line/form feeds collapsed to spaces. */
  getFlavorText(species: PokemonSpecies, language = 'en') {
    const entry = species.flavor_text_entries
      .filter((e) => e.language.name === language)
      .at(-1)
    return entry?.flavor_text.replace(/[\n\f]+/g, ' ') ?? null
  },

  /**
   * Level-up moves from the version group that has the most of them (the newest on
   * a tie), so levels are not mixed across games and the list is complete.
   * Sorted by level, then name.
   */
  getLevelUpMoves(pokemon: Pokemon): LevelUpMove[] {
    const byGroup = new Map<number, LevelUpMove[]>()
    for (const { move, version_group_details } of pokemon.moves) {
      for (const detail of version_group_details) {
        if (detail.move_learn_method.name !== 'level-up') continue
        const group = pokemonService.getIdFromUrl(detail.version_group.url)
        const moves = byGroup.get(group) ?? []
        moves.push({ name: move.name, level: detail.level_learned_at })
        byGroup.set(group, moves)
      }
    }

    const [, moves = []] =
      [...byGroup].sort(([idA, a], [idB, b]) => b.length - a.length || idB - idA)[0] ?? []
    return moves.sort((a, b) => a.level - b.level || a.name.localeCompare(b.name))
  },

  /** The chain flattened depth-first, each step with how it is reached. */
  flattenEvolutions(link: ChainLink, condition: string | null = null): EvolutionStep[] {
    return [
      {
        id: pokemonService.getIdFromUrl(link.species.url),
        name: link.species.name,
        condition,
      },
      ...link.evolves_to.flatMap((to) =>
        pokemonService.flattenEvolutions(to, describeEvolution(to.evolution_details[0])),
      ),
    ]
  },
}
