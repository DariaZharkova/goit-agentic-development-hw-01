import type { Show, ShowImage } from '../types/show'

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

export function toImage(value: unknown): ShowImage | null {
  if (!isRecord(value)) return null
  const { medium, original } = value
  if (typeof medium !== 'string' || medium === '') return null
  return { medium, original: typeof original === 'string' ? original : medium }
}

function toShow(value: unknown): Show | null {
  if (!isRecord(value)) return null
  const { id, name, genres, rating, image } = value
  if (typeof id !== 'number' || typeof name !== 'string') return null

  const average = isRecord(rating) ? rating.average : null

  return {
    id,
    name,
    genres: Array.isArray(genres)
      ? genres.filter((genre): genre is string => typeof genre === 'string')
      : [],
    rating: { average: typeof average === 'number' ? average : null },
    image: toImage(image),
  }
}

export function normalizeShows(data: unknown): Show[] {
  if (!Array.isArray(data)) {
    throw new Error('Unexpected response format from TVmaze API')
  }

  return data.map(toShow).filter((show): show is Show => show !== null)
}

export function normalizeSearchResults(data: unknown): Show[] {
  if (!Array.isArray(data)) {
    throw new Error('Unexpected response format from TVmaze API')
  }

  return data
    .map((item) => (isRecord(item) ? toShow(item.show) : null))
    .filter((show): show is Show => show !== null)
}
