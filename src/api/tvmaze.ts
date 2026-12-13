import type { Show } from '../types/show'
import { normalizeShows } from './normalizeShows'

const SHOWS_URL = 'https://api.tvmaze.com/shows?page=0'

export async function fetchShows(signal?: AbortSignal): Promise<Show[]> {
  const response = await fetch(SHOWS_URL, { signal })

  if (!response.ok) {
    throw new Error(`TVmaze API responded with HTTP ${response.status}`)
  }

  return normalizeShows(await response.json())
}
