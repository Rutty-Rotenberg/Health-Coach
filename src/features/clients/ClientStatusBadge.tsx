import { cn } from '@/utils/cn'
import { clientStatusLabels, type ClientStatus } from './types'

const colors: Record<ClientStatus, string> = {
  intake: 'bg-beige text-on-beige',
  active: 'bg-mint text-on-mint',
  follow_up: 'border border-on-beige/40 bg-surface text-on-beige',
  completed: 'border border-line bg-surface-low text-muted',
}

export function ClientStatusBadge({ status }: { status: ClientStatus }) {
  return (
    <span className={cn('shrink-0 rounded-full px-3 py-1 text-xs font-medium', colors[status])}>
      {clientStatusLabels[status]}
    </span>
  )
}
