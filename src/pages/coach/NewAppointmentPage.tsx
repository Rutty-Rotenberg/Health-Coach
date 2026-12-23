import { useNavigate, useSearchParams } from 'react-router'
import { PageHeader } from '@/components/common/PageHeader'
import { AppointmentForm } from '@/features/appointments/AppointmentForm'
import { createAppointment } from '@/features/appointments/appointmentsService'
import { paths } from '@/lib/paths'

export function NewAppointmentPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  // Set when the page is opened from a client's profile.
  const clientId = searchParams.get('client') ?? undefined

  return (
    <>
      <PageHeader title="קביעת פגישה" />
      <AppointmentForm
        defaultClientId={clientId}
        submitLabel="שמירה ביומן"
        cancelTo={clientId ? paths.coach.client(clientId) : paths.coach.calendar}
        onSave={async (values) => {
          await createAppointment(values)
          await navigate(
            clientId ? paths.coach.client(values.clientId) : paths.coach.calendarWeek(values.date),
            { replace: true },
          )
        }}
      />
    </>
  )
}
