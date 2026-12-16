import type { Show } from '../types/show'
import { ShowCard } from './ShowCard'

interface ShowGridProps {
  shows: Show[]
  onSelect: (id: number) => void
}

export function ShowGrid({ shows, onSelect }: ShowGridProps) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {shows.map((show) => (
        <li key={show.id}>
          <ShowCard show={show} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  )
}
