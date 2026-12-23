import { CalendarPlus } from 'lucide-react'
import { useCallback } from 'react'
import { ErrorState, LoadingState } from '@/components/common/StatusMessage'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Card } from '@/components/ui/Card'
import { useAsyncData } from '@/hooks/useAsyncData'
import { paths } from '@/lib/paths'
import { AppointmentItem } from './AppointmentItem'
import { fetchClientAppointments } from './appointmentsService'

/** The planned and past appointments of one client. */
export function ClientAppointments({ clientId }: { clientId: string }) {
  const { state, retry } = useAsyncData(
    useCallback(() => fetchClientAppointments(clientId), [clientId]),
  )

  if (state.status === 'loading') return <LoadingState />
  if (state.status === 'error') {
    return <ErrorState message="לא הצלחנו לטעון את הפגישות." onRetry={retry} />
  }

  return (
    <Card>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl">פגישות והיסטוריית ליווי</h2>
        <ButtonLink to={paths.coach.newAppointment(clientId)} variant="secondary">
          <CalendarPlus aria-hidden className="size-4" />
          קביעת פגישה
        </ButtonLink>
      </div>
      {state.data.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {state.data.map((appointment) => (
            <li key={appointment.id}>
              <AppointmentItem appointment={appointment} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted">עדיין לא נקבעו פגישות.</p>
      )}
    </Card>
  )
}
