import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  to: string
  icon?: LucideIcon
  /** Highlight only on an exact match. Needed for parents such as "/coach". */
  end?: boolean
}
