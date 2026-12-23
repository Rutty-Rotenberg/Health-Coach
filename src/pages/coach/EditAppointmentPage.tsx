import { useNavigate } from 'react-router'
import { PageHeader } from '@/components/common/PageHeader'
import { AppointmentForm } from '@/features/appointments/AppointmentForm'
import { AppointmentLoader } from '@/features/appointments/AppointmentLoader'
import { updateAppointment } from '@/features/appointments/appointmentsService'
import { paths } from '@/lib/paths'

export function EditAppointmentPage() {
  const navigate = useNavigate()

  return (
    <AppointmentLoader>
      {(appointment) => (
        <>
          <PageHeader title="עריכת פגישה" description={appointment.client.fullName} />
          <AppointmentForm
            appointment={appointment}
            submitLabel="שמירת השינויים"
            cancelTo={paths.coach.appointment(appointment.id)}
            onSave={async (values) => {
              await updateAppointment(appointment.id, values)
              await navigate(paths.coach.appointment(appointment.id), { replace: true })
            }}
          />
        </>
      )}
    </AppointmentLoader>
  )
}
