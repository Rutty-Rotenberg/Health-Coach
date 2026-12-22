import { ArrowRight, Lock } from 'lucide-react'
import { Link, Navigate, useLocation } from 'react-router'
import { LeafBranch } from '@/components/common/LeafBranch'
import { Logo } from '@/components/common/Logo'
import { ErrorState, LoadingState } from '@/components/common/StatusMessage'
import { Card } from '@/components/ui/Card'
import { useAuth } from '@/features/auth/AuthContext'
import { LoginForm } from '@/features/auth/LoginForm'
import { roleHome } from '@/features/auth/roleHome'
import { SignOutButton } from '@/features/auth/SignOutButton'
import { paths } from '@/lib/paths'

export function LoginPage() {
  const { auth, retry } = useAuth()
  const location = useLocation()

  if (auth.status === 'signedIn') {
    // Return to the page that asked for a login, but only inside this user's own area.
    const home = roleHome[auth.profile.role]
    const from: unknown = location.state?.from
    const target = typeof from === 'string' && from.startsWith(home) ? from : home
    return <Navigate to={target} replace />
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <title>התחברות | פשוט לחיות טבעי</title>
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 p-4 md:px-8">
        <Logo to={paths.home} />
        <Link
          to={paths.home}
          className="flex min-h-11 items-center gap-1 rounded-full px-4 text-sm text-muted hover:bg-surface-low hover:text-ink"
        >
          <ArrowRight aria-hidden className="size-4" />
          חזרה לאתר
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-8">
        {auth.status === 'loading' && <LoadingState />}
        {auth.status === 'error' && (
          <div className="flex flex-col items-center gap-4">
            <ErrorState message="לא הצלחנו לטעון את הפרטים שלך." onRetry={retry} />
            <SignOutButton />
          </div>
        )}
        {auth.status === 'signedOut' && (
          <Card className="relative flex w-full max-w-md flex-col gap-6 overflow-hidden md:p-8">
            <LeafBranch className="-top-3 -left-3 hidden size-32 text-primary/20 sm:block" />
            <div className="relative flex flex-col items-start gap-2">
              <span className="flex items-center gap-1 rounded-full bg-mint/50 px-4 py-1 text-xs font-medium text-on-mint">
                <Lock aria-hidden className="size-4" />
                אזור אישי מאובטח
              </span>
              <h1 className="text-3xl md:text-4xl">כניסה למתאמנות</h1>
              <p className="text-sm text-muted">
                התחברי כדי לצפות בתוכנית האישית שלך, במשימות השבועיות ובספריית התוכן הפרטית.
              </p>
            </div>
            <LoginForm />
            <p className="border-t border-line/60 pt-4 text-center text-sm text-muted">
              עדיין לא מתאמנת אצלנו?{' '}
              <Link to={paths.contact} className="font-medium text-primary hover:underline">
                לתיאום שיחת היכרות
              </Link>
            </p>
          </Card>
        )}
      </main>
      <footer className="py-4 text-center text-xs text-muted">
        פשוט לחיות טבעי · גישה פרטית למתאמנות רשומות בלבד
      </footer>
    </div>
  )
}
