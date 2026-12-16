import type { ShowDetails } from '../types/show'
import { isRecord, toImage } from './normalizeShows'

const MAX_CAST = 5

function toText(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed === '' ? null : trimmed
}

function toPositiveNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : null
}

function toYear(value: unknown): string | null {
  const text = toText(value)
  const match = text === null ? null : /^(\d{4})/.exec(text)
  return match ? match[1] : null
}

function toYears(premiered: unknown, ended: unknown, status: string | null): string | null {
  const start = toYear(premiered)
  if (start === null) return null
  const end = toYear(ended)
  if (end !== null) return end === start ? start : `${start}–${end}`
  return status === 'Running' ? `${start}–present` : start
}

function toCountry(network: unknown, webChannel: unknown): string | null {
  for (const channel of [network, webChannel]) {
    if (isRecord(channel) && isRecord(channel.country)) {
      const name = toText(channel.country.name)
      if (name !== null) return name
    }
  }
  return null
}

function toCast(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  const names = new Set<string>()
  for (const member of value) {
    if (names.size === MAX_CAST) break
    const name = isRecord(member) && isRecord(member.person) ? toText(member.person.name) : null
    if (name !== null) names.add(name)
  }
  return [...names]
}

function toSummary(value: unknown): string[] {
  const html = toText(value)
  if (html === null) return []
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const paragraphs = doc.body.querySelectorAll('p')
  const texts =
    paragraphs.length > 0
      ? Array.from(paragraphs, (p) => p.textContent ?? '')
      : [doc.body.textContent ?? '']
  return texts.map((text) => text.trim()).filter((text) => text !== '')
}

export function normalizeShowDetails(data: unknown): ShowDetails {
  if (!isRecord(data) || typeof data.id !== 'number' || toText(data.name) === null) {
    throw new Error('Unexpected response format from TVmaze API')
  }

  const status = toText(data.status)
  const embedded = isRecord(data._embedded) ? data._embedded : {}
  const seasons = Array.isArray(embedded.seasons) ? embedded.seasons.length : 0

  return {
    id: data.id,
    name: toText(data.name) ?? '',
    image: toImage(data.image),
    genres: Array.isArray(data.genres)
      ? data.genres.filter((genre): genre is string => toText(genre) !== null)
      : [],
    rating: isRecord(data.rating) ? toPositiveNumber(data.rating.average) : null,
    years: toYears(data.premiered, data.ended, status),
    country: toCountry(data.network, data.webChannel),
    seasons: seasons > 0 ? seasons : null,
    runtime: toPositiveNumber(data.runtime) ?? toPositiveNumber(data.averageRuntime),
    status,
    cast: toCast(embedded.cast),
    summary: toSummary(data.summary),
  }
}
