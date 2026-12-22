import { Outlet } from 'react-router'
import { Logo } from '@/components/common/Logo'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { paths } from '@/lib/paths'
import { MobileMenu } from './MobileMenu'
import { NavList } from './NavList'
import { publicNav } from './navigation'

export function PublicLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-10 border-b border-line bg-surface">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
          <Logo to={paths.home} />
          <div className="hidden items-center gap-4 lg:flex">
            <NavList items={publicNav} label="תפריט ראשי" orientation="horizontal" />
            <ButtonLink to={paths.login}>כניסה לאזור האישי</ButtonLink>
          </div>
          <div className="lg:hidden">
            <MobileMenu>
              <NavList items={publicNav} label="תפריט ראשי" />
              <ButtonLink to={paths.login} className="mt-3 w-full">
                כניסה לאזור האישי
              </ButtonLink>
            </MobileMenu>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 md:px-6 md:py-14">
        <Outlet />
      </main>
      <footer className="border-t border-line/60 bg-surface-low py-6 text-center text-sm text-muted">
        © {new Date().getFullYear()} פשוט לחיות טבעי
      </footer>
    </div>
  )
}
