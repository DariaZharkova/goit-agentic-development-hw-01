import type { Show, ShowDetails } from '../types/show'
import { normalizeShowDetails } from './normalizeShowDetails'
import { normalizeSearchResults, normalizeShows } from './normalizeShows'

const API_URL = 'https://api.tvmaze.com'
const SHOWS_URL = `${API_URL}/shows?page=0`

async function requestJson(url: string, signal?: AbortSignal): Promise<unknown> {
  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new Error(`TVmaze API responded with HTTP ${response.status}`)
  }

  return response.json()
}

export async function fetchShows(signal?: AbortSignal): Promise<Show[]> {
  return normalizeShows(await requestJson(SHOWS_URL, signal))
}

export async function searchShows(query: string, signal?: AbortSignal): Promise<Show[]> {
  const url = `${API_URL}/search/shows?q=${encodeURIComponent(query)}`
  return normalizeSearchResults(await requestJson(url, signal))
}

export async function fetchShowDetails(id: number, signal?: AbortSignal): Promise<ShowDetails> {
  const url = `${API_URL}/shows/${id}?embed[]=cast&embed[]=seasons`
  return normalizeShowDetails(await requestJson(url, signal))
}
