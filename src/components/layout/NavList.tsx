import { NavLink } from 'react-router'
import type { NavItem } from '@/types/navigation'
import { cn } from '@/utils/cn'

interface NavListProps {
  items: NavItem[]
  label: string
  orientation?: 'horizontal' | 'vertical'
}

export function NavList({ items, label, orientation = 'vertical' }: NavListProps) {
  return (
    <nav aria-label={label}>
      <ul className={cn('flex gap-1', orientation === 'vertical' && 'flex-col')}>
        {items.map(({ to, label: text, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex min-h-11 items-center gap-3 rounded-xl px-4 py-2 transition-colors',
                  isActive ? 'bg-mint font-medium text-on-mint' : 'text-muted hover:bg-mint/60',
                )
              }
            >
              {Icon && <Icon aria-hidden className="size-5 shrink-0" />}
              {text}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
