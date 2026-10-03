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

export interface PokemonSprites {
  front_default: string | null
  other: {
    'official-artwork': {
      front_default: string | null
      front_shiny: string | null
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
  habitat: NamedResource | null
  generation: NamedResource
  evolves_from_species: NamedResource | null
  evolution_chain: ApiResource
  flavor_text_entries: FlavorTextEntry[]
  genera: Genus[]
}

export interface TypePokemonSlot {
  slot: number
  pokemon: NamedResource
}

/** GET /type/{id or name} */
export interface PokemonTypeDetail {
  id: number
  name: PokemonTypeName
  pokemon: TypePokemonSlot[]
}
