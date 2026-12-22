import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export const isSupabaseConfigured = Boolean(url && publishableKey)

let client: SupabaseClient | undefined

/**
 * Returns the single shared Supabase client. It is created on first use, so the public
 * pages still work before the environment variables are set.
 */
export function getSupabase(): SupabaseClient {
  if (!url || !publishableKey) {
    throw new Error(
      'Supabase is not configured. Copy .env.example to .env.local, fill in the values and restart the dev server.',
    )
  }
  client ??= createClient(url, publishableKey)
  return client
}
