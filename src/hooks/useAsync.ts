import { useCallback, useEffect, useEffectEvent, useState } from 'react'

export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'success'; data: T }

type StoredState<T> = AsyncState<T> & { key: string }

/**
 * Runs `load` whenever `requestKey` changes (or on retry) and tracks its state.
 * `requestKey` must change whenever `load` would request something else.
 */
export function useAsync<T>(requestKey: string, load: (signal: AbortSignal) => Promise<T>) {
  const [attempt, setAttempt] = useState(0)
  const [stored, setStored] = useState<StoredState<T> | null>(null)
  const key = `${attempt}:${requestKey}`
  // An Effect Event, so a new `load` function on every render does not refetch.
  const runLoad = useEffectEvent(load)

  useEffect(() => {
    const controller = new AbortController()

    runLoad(controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return
        setStored({ key, status: 'success', data })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        const message = error instanceof Error ? error.message : String(error)
        setStored({ key, status: 'error', error: message })
      })

    return () => {
      controller.abort()
      // Forget the old result so returning to this request shows loading, not stale data.
      setStored(null)
    }
  }, [key])

  const retry = useCallback(() => {
    setAttempt((n) => n + 1)
  }, [])

  const state: AsyncState<T> =
    stored !== null && stored.key === key ? stored : { status: 'loading' }

  return { state, retry }
}
