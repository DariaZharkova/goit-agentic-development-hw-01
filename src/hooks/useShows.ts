import { useCallback, useEffect, useState } from 'react'
import { fetchShows, searchShows } from '../api/tvmaze'
import type { Show } from '../types/show'

type ShowsState =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'success'; shows: Show[] }

type StoredState = ShowsState & { key: string }

export function useShows(query: string) {
  const trimmed = query.trim()
  const [attempt, setAttempt] = useState(0)
  const [stored, setStored] = useState<StoredState | null>(null)
  const key = `${attempt}:${trimmed}`

  useEffect(() => {
    const controller = new AbortController()
    const request =
      trimmed === '' ? fetchShows(controller.signal) : searchShows(trimmed, controller.signal)

    request
      .then((shows) => {
        if (controller.signal.aborted) return
        setStored({ key, status: 'success', shows })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        const message = error instanceof Error ? error.message : String(error)
        setStored({ key, status: 'error', error: message })
      })

    return () => {
      controller.abort()
      // Forget the old result so returning to this query shows loading, not stale data.
      setStored(null)
    }
  }, [key, trimmed])

  const retry = useCallback(() => {
    setAttempt((n) => n + 1)
  }, [])

  const state: ShowsState = stored !== null && stored.key === key ? stored : { status: 'loading' }

  return { state, retry }
}
