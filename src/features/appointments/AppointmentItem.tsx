import { Link } from 'react-router'
import { paths } from '@/lib/paths'
import { formatDate, formatWeekday } from '@/utils/date'
import { AppointmentStatusBadge } from './AppointmentStatusBadge'
import { appointmentPurposeLabels, appointmentTypeLabels, type Appointment } from './types'

interface AppointmentItemProps {
  appointment: Appointment
  /** Leave out inside a client's own page, where the name is already known. */
  showClient?: boolean
}

/** One row in a list of appointments. Opens the documentation of the meeting. */
export function AppointmentItem({ appointment, showClient = false }: AppointmentItemProps) {
  const purpose = appointmentPurposeLabels[appointment.purpose]

  return (
    <Link
      to={paths.coach.appointment(appointment.id)}
      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line/60 bg-surface-low p-4 transition-colors hover:border-primary"
    >
      <span className="min-w-0">
        <span className="block font-medium break-words">
          {showClient ? `${appointment.client.fullName} · ${purpose}` : purpose}
        </span>
        <span className="block text-sm text-muted">
          {formatWeekday(appointment.date)}, {formatDate(appointment.date)} ·{' '}
          {appointment.startTime} · {appointment.durationMinutes} דק׳ ·{' '}
          {appointmentTypeLabels[appointment.type]}
        </span>
      </span>
      <AppointmentStatusBadge status={appointment.status} />
    </Link>
  )
}
