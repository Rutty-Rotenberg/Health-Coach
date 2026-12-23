import { ArrowRight, Pencil } from 'lucide-react'
import { useCallback, useState } from 'react'
import { Link } from 'react-router'
import { PageHeader } from '@/components/common/PageHeader'
import { ErrorState, LoadingState } from '@/components/common/StatusMessage'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Card } from '@/components/ui/Card'
import { SelectField } from '@/components/ui/SelectField'
import { AppointmentLoader } from '@/features/appointments/AppointmentLoader'
import { updateAppointmentStatus } from '@/features/appointments/appointmentsService'
import {
  appointmentPurposeLabels,
  appointmentStatuses,
  appointmentStatusLabels,
  appointmentTypeLabels,
  type Appointment,
} from '@/features/appointments/types'
import { MeetingForm } from '@/features/meetings/MeetingForm'
import { fetchDocumentation } from '@/features/meetings/meetingsService'
import { useAsyncData } from '@/hooks/useAsyncData'
import { paths } from '@/lib/paths'
import { formatDate, formatHebrewDate, formatWeekday } from '@/utils/date'

const statusOptions = appointmentStatuses.map((value) => ({
  value,
  label: appointmentStatusLabels[value],
}))

export function MeetingPage() {
  return <AppointmentLoader>{(appointment) => <Meeting appointment={appointment} />}</AppointmentLoader>
}

function Meeting({ appointment }: { appointment: Appointment }) {
  const { client, date } = appointment
  const { state, retry } = useAsyncData(
    useCallback(() => fetchDocumentation(appointment.id), [appointment.id]),
  )

  return (
    <>
      <Link
        to={paths.coach.client(client.id)}
        className="mb-4 inline-flex min-h-11 items-center gap-2 text-muted hover:text-primary"
      >
        <ArrowRight aria-hidden className="size-5" />
        חזרה לתיק של {client.fullName}
      </Link>
      <PageHeader
        title={`${appointmentPurposeLabels[appointment.purpose]}: ${client.fullName}`}
        actions={
          <ButtonLink to={paths.coach.editAppointment(appointment.id)} variant="secondary">
            <Pencil aria-hidden className="size-4" />
            עריכת הפגישה
          </ButtonLink>
        }
      />
      <Card className="mb-6 flex flex-wrap items-center justify-between gap-5">
        <div>
          <p className="font-medium">
            {formatWeekday(date)}, {formatDate(date)} · {appointment.startTime}
          </p>
          <p className="text-sm text-muted">
            {formatHebrewDate(date)} · {appointment.durationMinutes} דקות ·{' '}
            {appointmentTypeLabels[appointment.type]}
          </p>
          {appointment.purpose === 'intake' && (
            <Link
              to={paths.coach.clientForm(client.id, 'intake')}
              className="mt-2 inline-block font-medium text-primary hover:underline"
            >
              למילוי טופס התשאול
            </Link>
          )}
        </div>
        <StatusSelect appointment={appointment} />
      </Card>
      {state.status === 'loading' && <LoadingState />}
      {state.status === 'error' && (
        <ErrorState message="לא הצלחנו לטעון את התיעוד." onRetry={retry} />
      )}
      {state.status === 'success' && (
        <MeetingForm appointment={appointment} documentation={state.data} />
      )}
    </>
  )
}

/** Saves a new status right away, without touching the text that is being written below. */
function StatusSelect({ appointment }: { appointment: Appointment }) {
  const [status, setStatus] = useState(appointment.status)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string>()

  async function change(value: string) {
    const next = appointmentStatuses.find((candidate) => candidate === value)
    if (!next) return
    setIsSaving(true)
    setError(undefined)
    try {
      await updateAppointmentStatus(appointment.id, next)
      setStatus(next)
    } catch (cause) {
      console.error('Updating the status failed', cause)
      setError('הסטטוס לא עודכן. אפשר לנסות שוב.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <SelectField
      label="סטטוס הפגישה"
      className="min-w-44"
      options={statusOptions}
      value={status}
      disabled={isSaving}
      error={error}
      onChange={(event) => void change(event.target.value)}
    />
  )
}
