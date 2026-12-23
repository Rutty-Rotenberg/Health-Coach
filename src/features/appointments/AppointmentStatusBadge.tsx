import { cn } from '@/utils/cn'
import { appointmentStatusLabels, type AppointmentStatus } from './types'

const colors: Record<AppointmentStatus, string> = {
  scheduled: 'border border-primary bg-surface text-primary',
  completed: 'bg-mint text-on-mint',
  cancelled: 'border border-line bg-surface-low text-muted',
  postponed: 'bg-beige text-on-beige',
}

export function AppointmentStatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <span className={cn('shrink-0 rounded-full px-3 py-1 text-xs font-medium', colors[status])}>
      {appointmentStatusLabels[status]}
    </span>
  )
}
