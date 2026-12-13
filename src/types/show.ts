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
