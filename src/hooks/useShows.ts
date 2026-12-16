import { fetchShows, searchShows } from '../api/tvmaze'
import { useAsync } from './useAsync'

export function useShows(query: string) {
  const trimmed = query.trim()

  return useAsync(`shows:${trimmed}`, (signal) =>
    trimmed === '' ? fetchShows(signal) : searchShows(trimmed, signal),
  )
}
