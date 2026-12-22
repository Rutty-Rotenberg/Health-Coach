import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { isSupabaseConfigured } from '@/lib/supabase'
import { AuthContext } from './AuthContext'
import { fetchProfile, watchUserId } from './authService'
import type { AuthState, Profile } from './types'

/** The last finished profile request. A null profile means that it failed. */
interface ProfileResult {
  userId: string
  profile: Profile | null
}

function toAuthState(userId: string | null | undefined, result: ProfileResult | null): AuthState {
  if (userId === undefined) return { status: 'loading' }
  if (userId === null) return { status: 'signedOut' }
  // A result that belongs to a previous user must never be shown to the current one.
  if (result?.userId !== userId) return { status: 'loading' }
  return result.profile ? { status: 'signedIn', profile: result.profile } : { status: 'error' }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  // undefined = not known yet, null = signed out
  const [userId, setUserId] = useState<string | null | undefined>(
    isSupabaseConfigured ? undefined : null,
  )
  const [result, setResult] = useState<ProfileResult | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (isSupabaseConfigured) return watchUserId(setUserId)
  }, [])

  useEffect(() => {
    if (!userId) return
    let isCurrent = true
    fetchProfile(userId)
      .catch((error: unknown) => {
        console.error('Loading the user profile failed', error)
        return null
      })
      .then((profile) => {
        if (isCurrent) setResult({ userId, profile })
      })
    return () => {
      isCurrent = false
    }
  }, [userId, attempt])

  const retry = useCallback(() => {
    setResult(null)
    setAttempt((current) => current + 1)
  }, [])

  const value = useMemo(
    () => ({ auth: toAuthState(userId, result), retry }),
    [userId, result, retry],
  )
  return <AuthContext value={value}>{children}</AuthContext>
}
