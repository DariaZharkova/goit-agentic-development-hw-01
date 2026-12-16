export interface ShowImage {
  medium: string
  original: string
}

export interface Show {
  id: number
  name: string
  genres: string[]
  rating: { average: number | null }
  image: ShowImage | null
}

export interface ShowDetails {
  id: number
  name: string
  image: ShowImage | null
  genres: string[]
  rating: number | null
  years: string | null
  country: string | null
  seasons: number | null
  runtime: number | null
  status: string | null
  cast: string[]
  summary: string[]
}
