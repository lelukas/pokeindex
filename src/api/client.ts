const BASE_URL = 'https://pokeapi.co/api/v2'

export class ApiError extends Error {
  readonly status: number
  readonly url: string

  constructor(status: number, url: string) {
    super(`Request failed with status ${status}: ${url}`)
    this.name = 'ApiError'
    this.status = status
    this.url = url
  }
}

// No app-level cache: PokéAPI sends `cache-control: max-age=86400`, so the
// browser already serves repeated requests without hitting the network.
export async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const url = `${BASE_URL}${path}`
  const res = await fetch(url, { signal })
  if (!res.ok) throw new ApiError(res.status, url)
  return res.json() as Promise<T>
}
