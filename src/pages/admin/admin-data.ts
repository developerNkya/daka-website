import { useEffect, useState } from 'react'

export const PAGE_SIZE = 20

type PageState<T> = { rows: T[]; count: number; pending: boolean; error: boolean }

export function useAdminPage<T>(load: (signal: AbortSignal) => Promise<{ rows: T[]; count: number }>) {
  const [state, setState] = useState<PageState<T>>({ rows: [], count: 0, pending: true, error: false })
  const [version, setVersion] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      setState((current) => ({ ...current, pending: true, error: false }))
      void load(controller.signal).then(
        ({ rows, count }) => { if (!controller.signal.aborted) setState({ rows, count, pending: false, error: false }) },
        () => { if (!controller.signal.aborted) setState({ rows: [], count: 0, pending: false, error: true }) },
      )
    }, 180)
    return () => { window.clearTimeout(timer); controller.abort() }
  }, [load, version])
  return { ...state, refresh: () => setVersion((value) => value + 1) }
}

export function adminError(error: unknown) {
  const code = typeof error === 'object' && error && 'code' in error ? error.code : ''
  if (code === '23505') return 'A career opportunity already uses this slug.'
  if (code === '42501') return 'Your account does not have permission for this action.'
  return 'The change couldn’t be saved. Refresh the page and try again.'
}
