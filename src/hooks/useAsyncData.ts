import { useCallback, useEffect, useState } from 'react'

export type AsyncData<T> =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; data: T }

/**
 * Loads data when the component appears and whenever `load` changes.
 * `load` must be stable: a function defined outside the component, or wrapped in useCallback.
 */
export function useAsyncData<T>(load: () => Promise<T>): { state: AsyncData<T>; retry: () => void } {
  const [result, setResult] = useState<{ load: () => Promise<T>; state: AsyncData<T> } | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let isCurrent = true
    load().then(
      (data) => {
        if (isCurrent) setResult({ load, state: { status: 'success', data } })
      },
      (error: unknown) => {
        console.error('Loading data failed', error)
        if (isCurrent) setResult({ load, state: { status: 'error' } })
      },
    )
    return () => {
      isCurrent = false
    }
  }, [load, attempt])

  const retry = useCallback(() => {
    setResult(null)
    setAttempt((current) => current + 1)
  }, [])

  // A result of a previous `load` (e.g. another client) must never be shown.
  return { state: result?.load === load ? result.state : { status: 'loading' }, retry }
}
