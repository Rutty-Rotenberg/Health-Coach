import { Navigate, Outlet, useLocation } from 'react-router'
import { ErrorState, LoadingState } from '@/components/common/StatusMessage'
import { paths } from '@/lib/paths'
import { useAuth } from './AuthContext'
import { roleHome } from './roleHome'
import { SignOutButton } from './SignOutButton'
import type { UserRole } from './types'

/**
 * Shows the nested pages only to users with the given role.
 * This is for convenience, not security: the data itself is protected by RLS in the database.
 */
export function RequireRole({ role }: { role: UserRole }) {
  const { auth, retry } = useAuth()
  const { pathname } = useLocation()

  if (auth.status === 'loading') return <LoadingState />
  if (auth.status === 'signedOut') {
    return <Navigate to={paths.login} replace state={{ from: pathname }} />
  }
  if (auth.status === 'error') {
    return (
      <main className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-20">
        <ErrorState message="לא הצלחנו לטעון את הפרטים שלך." onRetry={retry} />
        <SignOutButton />
      </main>
    )
  }
  if (auth.profile.role !== role) return <Navigate to={roleHome[auth.profile.role]} replace />
  return <Outlet />
}
