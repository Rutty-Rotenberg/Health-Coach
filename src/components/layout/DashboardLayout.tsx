import { Outlet } from 'react-router'
import { LeafBranch } from '@/components/common/LeafBranch'
import { Logo } from '@/components/common/Logo'
import { useAuth } from '@/features/auth/AuthContext'
import { SignOutButton } from '@/features/auth/SignOutButton'
import type { NavItem } from '@/types/navigation'
import { MobileMenu } from './MobileMenu'
import { NavList } from './NavList'

interface DashboardLayoutProps {
  navItems: NavItem[]
  homePath: string
  areaLabel: string
}

/** Shared frame for the coach and client areas: side menu on desktop, top bar on mobile. */
export function DashboardLayout({ navItems, homePath, areaLabel }: DashboardLayoutProps) {
  const { auth } = useAuth()
  const userName = auth.status === 'signedIn' ? auth.profile.fullName : ''

  const account = (
    <div className="mt-4 border-t border-line/60 pt-3">
      {userName && <p className="px-4 pb-1 text-sm font-medium">{userName}</p>}
      <SignOutButton />
    </div>
  )

  return (
    <div className="min-h-dvh lg:flex">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-line/60 bg-surface-low px-4 lg:hidden">
        <Logo to={homePath} subtitle={areaLabel} />
        <MobileMenu>
          <NavList items={navItems} label={areaLabel} />
          {account}
        </MobileMenu>
      </header>
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col overflow-hidden border-e border-line/60 bg-surface-low p-6 lg:flex">
        <LeafBranch className="bottom-24 -left-6 size-36 -scale-y-100 text-primary/25" />
        <Logo to={homePath} subtitle={areaLabel} />
        <div className="relative mt-8 min-h-0 flex-1 overflow-y-auto">
          <NavList items={navItems} label={areaLabel} />
        </div>
        <div className="relative">{account}</div>
      </aside>
      <main className="mx-auto w-full max-w-6xl min-w-0 flex-1 px-4 py-8 md:px-8">
        <Outlet />
      </main>
    </div>
  )
}
