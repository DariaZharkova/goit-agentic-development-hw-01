import { useEffect, useId, useRef, useState } from 'react'
import type { MouseEvent, PointerEvent, ReactNode } from 'react'
import { useShowDetails } from '../hooks/useShowDetails'
import type { ShowDetails } from '../types/show'
import { ErrorMessage } from './ErrorMessage'
import { Loader } from './Loader'

interface ShowModalProps {
  showId: number
  onClose: () => void
}

export function ShowModal({ showId, onClose }: ShowModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pressedOnBackdrop = useRef(false)
  const titleId = useId()
  const { state, retry } = useShowDetails(showId)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  useEffect(() => {
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
    }
  }, [])

  const close = () => dialogRef.current?.close()

  // Close only when both press and release happen on the backdrop,
  // so a text selection dragged out of the window does not close it.
  const handlePointerDown = (event: PointerEvent<HTMLDialogElement>) => {
    pressedOnBackdrop.current = event.target === event.currentTarget
  }

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (pressedOnBackdrop.current && event.target === event.currentTarget) close()
    pressedOnBackdrop.current = false
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      aria-labelledby={state.status === 'success' ? titleId : undefined}
      aria-label={state.status === 'success' ? undefined : 'Show details'}
      className="m-auto max-h-[90svh] w-[calc(100%-2rem)] max-w-3xl overflow-hidden rounded-lg bg-white p-0 text-slate-900 shadow-xl ring-1 ring-slate-200 backdrop:bg-slate-950/60 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-800"
    >
      {/* Outside the scrolling wrapper, so it stays in view while the content scrolls. */}
      <button
        type="button"
        onClick={close}
        aria-label="Close"
        title="Close"
        className="absolute top-3 right-5 z-10 cursor-pointer rounded-md bg-white p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100 dark:focus-visible:outline-indigo-400"
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>

      {/* Scroll inside a wrapper, not on <dialog>: a click on the dialog's own
          scrollbar would have the dialog as its target, like a backdrop click. */}
      <div className="max-h-[90svh] overflow-y-auto overscroll-contain p-6">
        {state.status === 'loading' && <Loader message="Loading show details…" />}
        {state.status === 'error' && (
          <div className="py-10">
            <ErrorMessage
              message="Could not load show details. Check your connection and try again."
              details={state.error}
              onRetry={retry}
            />
          </div>
        )}
        {state.status === 'success' && <ShowDetailsContent show={state.data} titleId={titleId} />}
      </div>
    </dialog>
  )
}

interface ShowDetailsContentProps {
  show: ShowDetails
  titleId: string
}

function ShowDetailsContent({ show, titleId }: ShowDetailsContentProps) {
  const { name, image, genres, rating, years, country, seasons, runtime, status, cast, summary } =
    show
  const [imageFailed, setImageFailed] = useState(false)
  const hasDetails =
    years !== null ||
    country !== null ||
    seasons !== null ||
    runtime !== null ||
    status !== null ||
    cast.length > 0

  return (
    <>
      <div className="flex flex-col gap-6 min-[480px]:flex-row">
        <div className="mx-auto aspect-210/295 w-1/2 max-w-48 min-w-40 shrink-0 self-start overflow-hidden rounded-lg bg-slate-200 min-[480px]:mx-0 min-[480px]:w-[35%] min-[480px]:max-w-56 min-[480px]:min-w-0 dark:bg-slate-800">
          {image && !imageFailed ? (
            <img
              src={image.original}
              alt={`${name} poster`}
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-slate-500 dark:text-slate-400">
              No image
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <h2
            id={titleId}
            className="pr-10 text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-100"
          >
            {name}
          </h2>

          {rating !== null && (
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              <span className="text-amber-500" aria-hidden="true">
                ★
              </span>{' '}
              <span aria-label={`Rating ${rating}`}>{rating}</span>
            </p>
          )}

          {genres.length > 0 && (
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
          )}

          {hasDetails && (
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
              {years !== null && <DetailRow label="Years">{years}</DetailRow>}
              {country !== null && <DetailRow label="Country">{country}</DetailRow>}
              {seasons !== null && <DetailRow label="Seasons">{seasons}</DetailRow>}
              {runtime !== null && <DetailRow label="Episode runtime">{runtime} min</DetailRow>}
              {status !== null && <DetailRow label="Status">{status}</DetailRow>}
              {cast.length > 0 && <DetailRow label="Cast">{cast.join(', ')}</DetailRow>}
            </dl>
          )}
        </div>
      </div>

      {summary.length > 0 && (
        <section className="mt-6">
          <h3 className="mb-2 text-base font-semibold text-slate-900 dark:text-slate-100">
            Summary
          </h3>
          <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {summary.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>
      )}
    </>
  )
}

interface DetailRowProps {
  label: string
  children: ReactNode
}

function DetailRow({ label, children }: DetailRowProps) {
  return (
    <>
      <dt className="text-slate-500 dark:text-slate-400">{label}</dt>
      <dd className="text-slate-700 dark:text-slate-300">{children}</dd>
    </>
  )
}
