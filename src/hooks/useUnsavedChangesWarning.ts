import { useEffect } from 'react'
import { useBlocker } from 'react-router'

const message = 'יש שינויים שלא נשמרו. לצאת בלי לשמור?'

/** Asks before leaving the page, inside the app or by closing the tab, while there are changes. */
export function useUnsavedChangesWarning(hasChanges: boolean) {
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      hasChanges && currentLocation.pathname !== nextLocation.pathname,
  )

  useEffect(() => {
    if (blocker.state !== 'blocked') return
    if (window.confirm(message)) blocker.proceed()
    else blocker.reset()
  }, [blocker])

  useEffect(() => {
    if (!hasChanges) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [hasChanges])
}
