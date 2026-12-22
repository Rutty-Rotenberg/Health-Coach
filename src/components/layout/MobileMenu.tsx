import { Menu, X } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router'

/** Menu button and dropdown panel for small screens. Closes itself after navigation. */
export function MobileMenu({ children }: { children: ReactNode }) {
  const { key } = useLocation()
  // Remember where the menu was opened: when the location changes, it is no longer open.
  const [openedAt, setOpenedAt] = useState<string | null>(null)
  const isOpen = openedAt === key
  const panelId = useId()
  const Icon = isOpen ? X : Menu

  return (
    <div onKeyDown={(event) => event.key === 'Escape' && setOpenedAt(null)}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? 'סגירת התפריט' : 'פתיחת התפריט'}
        onClick={() => setOpenedAt(isOpen ? null : key)}
        className="flex size-11 items-center justify-center rounded-full text-primary hover:bg-mint"
      >
        <Icon aria-hidden className="size-6" />
      </button>
      <div
        id={panelId}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full z-20 border-b border-line bg-surface p-4 shadow-card"
      >
        {children}
      </div>
    </div>
  )
}
