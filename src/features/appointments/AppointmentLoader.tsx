import { useCallback, type ReactNode } from 'react'
import { useParams } from 'react-router'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StatusMessage'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { useAsyncData } from '@/hooks/useAsyncData'
import { paths } from '@/lib/paths'
import { fetchAppointment } from './appointmentsService'
import type { Appointment } from './types'

/** Loads the appointment whose id is in the address. */
export function AppointmentLoader({ children }: { children: (item: Appointment) => ReactNode }) {
  const { appointmentId = '' } = useParams()
  const { state, retry } = useAsyncData(
    useCallback(() => fetchAppointment(appointmentId), [appointmentId]),
  )

  if (state.status === 'loading') return <LoadingState />
  if (state.status === 'error') {
    return <ErrorState message="לא הצלחנו לטעון את הפגישה." onRetry={retry} />
  }
  if (!state.data) {
    return (
      <EmptyState
        title="הפגישה לא נמצאה"
        action={<ButtonLink to={paths.coach.calendar}>חזרה ליומן</ButtonLink>}
      />
    )
  }
  return children(state.data)
}
