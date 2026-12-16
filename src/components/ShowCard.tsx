import { useState } from 'react'
import type { Show } from '../types/show'

interface ShowCardProps {
  show: Show
  onSelect: (id: number) => void
}

export function ShowCard({ show, onSelect }: ShowCardProps) {
  const { id, name, genres, rating, image } = show
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="relative flex h-full cursor-pointer flex-col overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-slate-200 transition focus-within:ring-2 focus-within:ring-indigo-600 hover:shadow-md dark:bg-slate-900 dark:ring-slate-800 dark:focus-within:ring-indigo-400">
      <div className="aspect-210/295 w-full bg-slate-200 dark:bg-slate-800">
        {image && !imageFailed ? (
          <img
            src={image.medium}
            alt={`${name} poster`}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-slate-500 dark:text-slate-400">
            No image
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-3">
        <h2 className="text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100">
          <button
            type="button"
            onClick={() => onSelect(id)}
            className="line-clamp-2 cursor-pointer text-left outline-none after:absolute after:inset-0"
          >
            {name}
          </button>
        </h2>

        {genres.length > 0 ? (
          <ul className="flex flex-wrap gap-1" aria-label="Genres">
            {genres.map((genre) => (
              <li
                key={genre}
                className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
              >
                {genre}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-slate-400">No genres</p>
        )}

        <p className="mt-auto text-sm font-medium text-slate-700 dark:text-slate-300">
          {rating.average !== null ? (
            <>
              <span className="text-amber-500" aria-hidden="true">
                ★
              </span>{' '}
              <span aria-label={`Rating ${rating.average}`}>{rating.average}</span>
            </>
          ) : (
            <span className="text-slate-400">No rating</span>
          )}
        </p>
      </div>
    </article>
  )
}
