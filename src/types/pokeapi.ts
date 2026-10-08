/** Subset of the PokéAPI v2 responses used by the app. */

export interface NamedResource {
  name: string
  url: string
}

export interface ApiResource {
  url: string
}

export interface NamedResourceList {
  count: number
  next: string | null
  previous: string | null
  results: NamedResource[]
}

export type PokemonTypeName =
  | 'normal'
  | 'fighting'
  | 'flying'
  | 'poison'
  | 'ground'
  | 'rock'
  | 'bug'
  | 'ghost'
  | 'steel'
  | 'fire'
  | 'water'
  | 'grass'
  | 'electric'
  | 'psychic'
  | 'ice'
  | 'dragon'
  | 'dark'
  | 'fairy'

export type StatName =
  | 'hp'
  | 'attack'
  | 'defense'
  | 'special-attack'
  | 'special-defense'
  | 'speed'

/** GET /pokemon?limit&offset */
export type PokemonList = NamedResourceList

/** GET /type */
export type TypeList = NamedResourceList

export interface PokemonTypeSlot {
  slot: number
  type: NamedResource & { name: PokemonTypeName }
}

export interface PokemonStat {
  base_stat: number
  effort: number
  stat: NamedResource & { name: StatName }
}

export interface PokemonAbility {
  ability: NamedResource
  is_hidden: boolean
  slot: number
}

export interface PokemonMoveVersion {
  level_learned_at: number
  move_learn_method: NamedResource
  version_group: NamedResource
}

export interface PokemonMove {
  move: NamedResource
  version_group_details: PokemonMoveVersion[]
}

export interface PokemonSprites {
  front_default: string | null
  other: {
    'official-artwork': {
      front_default: string | null
      front_shiny: string | null
    }
    home: {
      front_default: string | null
    }
  }
  versions: {
    'generation-ii': {
      gold: {
        front_default: string | null
      }
    }
  }
}

/** GET /pokemon/{id or name}. Height is in decimetres, weight in hectograms. */
export interface Pokemon {
  id: number
  name: string
  height: number
  weight: number
  base_experience: number | null
  types: PokemonTypeSlot[]
  stats: PokemonStat[]
  abilities: PokemonAbility[]
  moves: PokemonMove[]
  sprites: PokemonSprites
  species: NamedResource
}

export interface FlavorTextEntry {
  flavor_text: string
  language: NamedResource
  version: NamedResource
}

export interface Genus {
  genus: string
  language: NamedResource
}

/** GET /pokemon-species/{id or name} */
export interface PokemonSpecies {
  id: number
  name: string
  is_baby: boolean
  is_legendary: boolean
  is_mythical: boolean
  capture_rate: number
  color: NamedResource
  growth_rate: NamedResource
  habitat: NamedResource | null
  generation: NamedResource
  evolves_from_species: NamedResource | null
  evolution_chain: ApiResource
  flavor_text_entries: FlavorTextEntry[]
  genera: Genus[]
}

export interface EvolutionDetail {
  min_level: number | null
  item: NamedResource | null
  trigger: NamedResource
}

export interface ChainLink {
  species: NamedResource
  evolution_details: EvolutionDetail[]
  evolves_to: ChainLink[]
}

/** GET /evolution-chain/{id} */
export interface EvolutionChain {
  id: number
  chain: ChainLink
}
