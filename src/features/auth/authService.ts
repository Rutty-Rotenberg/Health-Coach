import { isAuthApiError } from '@supabase/supabase-js'
import { getSupabase } from '@/lib/supabase'
import type { Profile } from './types'

/** Calls the listener now and on every sign-in or sign-out. Returns an unsubscribe function. */
export function watchUserId(listener: (userId: string | null) => void): () => void {
  const { data } = getSupabase().auth.onAuthStateChange((_event, session) => {
    listener(session?.user.id ?? null)
  })
  return () => data.subscription.unsubscribe()
}

export async function fetchProfile(userId: string): Promise<Profile> {
  const { data, error } = await getSupabase()
    .from('profiles')
    .select('id, role, full_name')
    .eq('id', userId)
    .single()
  if (error) throw error
  return { id: data.id, role: data.role, fullName: data.full_name }
}

export async function signIn(email: string, password: string): Promise<void> {
  const { error } = await getSupabase().auth.signInWithPassword({ email, password })
  if (error) throw error
}

/** Signs out on this device only. */
export async function signOut(): Promise<void> {
  const { error } = await getSupabase().auth.signOut({ scope: 'local' })
  if (error) throw error
}

export function getSignInErrorMessage(error: unknown): string {
  if (isAuthApiError(error)) {
    if (error.code === 'invalid_credentials') return 'הדוא״ל או הסיסמה אינם נכונים.'
    if (error.code === 'email_not_confirmed') return 'כתובת הדוא״ל עדיין לא אומתה.'
    if (error.status === 429) return 'היו יותר מדי ניסיונות. אפשר לנסות שוב בעוד כמה דקות.'
  }
  return 'לא הצלחנו להתחבר כרגע. כדאי לבדוק את החיבור לאינטרנט ולנסות שוב.'
}
