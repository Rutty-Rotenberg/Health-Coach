export type UserRole = 'coach' | 'client'

export interface Profile {
  id: string
  role: UserRole
  fullName: string
}

export type AuthState =
  | { status: 'loading' }
  | { status: 'signedOut' }
  | { status: 'signedIn'; profile: Profile }
  /** Signed in, but the profile (and so the role) could not be loaded. */
  | { status: 'error' }
