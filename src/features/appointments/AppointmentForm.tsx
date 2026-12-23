import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { ErrorState, LoadingState } from '@/components/common/StatusMessage'
import { Button } from '@/components/ui/Button'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Card } from '@/components/ui/Card'
import { SelectField } from '@/components/ui/SelectField'
import { TextField } from '@/components/ui/TextField'
import { fetchClients } from '@/features/clients/clientsService'
import type { Client } from '@/features/clients/types'
import { useAsyncData } from '@/hooks/useAsyncData'
import { formatHebrewDate, formatWeekday } from '@/utils/date'
import { appointmentSchema, type AppointmentFormValues } from './appointmentSchema'
import {
  appointmentPurposeLabels,
  appointmentPurposes,
  appointmentStatuses,
  appointmentStatusLabels,
  appointmentTypeLabels,
  appointmentTypes,
  type Appointment,
} from './types'

const emptyOption = { value: '', label: 'יש לבחור' }
const purposeOptions = [
  emptyOption,
  ...appointmentPurposes.map((value) => ({ value, label: appointmentPurposeLabels[value] })),
]
const typeOptions = appointmentTypes.map((value) => ({ value, label: appointmentTypeLabels[value] }))
const statusOptions = appointmentStatuses.map((value) => ({
  value,
  label: appointmentStatusLabels[value],
}))
const durations = [15, 30, 45, 60, 75, 90, 120]

interface AppointmentFormProps {
  /** The appointment to edit. Leave out to add a new one. */
  appointment?: Appointment
  defaultClientId?: string
  submitLabel: string
  cancelTo: string
  onSave: (values: AppointmentFormValues) => Promise<void>
}

export function AppointmentForm(props: AppointmentFormProps) {
  const { state, retry } = useAsyncData(fetchClients)

  if (state.status === 'loading') return <LoadingState />
  if (state.status === 'error') {
    return <ErrorState message="לא הצלחנו לטעון את רשימת המתאמנים." onRetry={retry} />
  }
  return <LoadedForm {...props} clients={state.data} />
}

function LoadedForm({
  appointment,
  defaultClientId = '',
  submitLabel,
  cancelTo,
  onSave,
  clients,
}: AppointmentFormProps & { clients: Client[] }) {
  const {
    register,
    control,
    handleSubmit,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      clientId: appointment?.client.id ?? defaultClientId,
      purpose: appointment?.purpose,
      type: appointment?.type ?? 'in_person',
      status: appointment?.status ?? 'scheduled',
      date: appointment?.date ?? '',
      startTime: appointment?.startTime ?? '',
      durationMinutes: String(appointment?.durationMinutes ?? 45),
    },
  })
  const [purpose, date] = useWatch({ control, name: ['purpose', 'date'] })
  const durationOptions = [...new Set([...durations, appointment?.durationMinutes ?? 45])]
    .sort((a, b) => a - b)
    .map((minutes) => ({ value: String(minutes), label: `${minutes} דקות` }))

  async function onSubmit(values: AppointmentFormValues) {
    try {
      await onSave(values)
    } catch (error) {
      console.error('Saving the appointment failed', error)
      setError('root', { message: 'לא הצלחנו לשמור את הפגישה. אפשר לנסות שוב.' })
    }
  }

  return (
    <Card className="max-w-3xl">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            label="מתאמן/ת"
            options={[
              emptyOption,
              ...clients.map((client) => ({ value: client.id, label: client.fullName })),
            ]}
            error={errors.clientId?.message}
            {...register('clientId')}
          />
          <SelectField
            label="מטרת הפגישה"
            options={purposeOptions}
            error={errors.purpose?.message}
            {...register('purpose', {
              onChange: (event) => {
                if (event.target.value === 'intake') setValue('type', 'in_person')
              },
            })}
          />
          <div>
            <TextField
              label="תאריך"
              type="date"
              error={errors.date?.message}
              {...register('date')}
            />
            {date && (
              <p className="mt-1 text-sm text-muted">
                {formatWeekday(date)}, {formatHebrewDate(date)}
              </p>
            )}
          </div>
          <TextField
            label="שעה"
            type="time"
            error={errors.startTime?.message}
            {...register('startTime')}
          />
          <SelectField label="משך" options={durationOptions} {...register('durationMinutes')} />
          <SelectField
            label="סוג הפגישה"
            options={typeOptions}
            error={errors.type?.message}
            {...register('type')}
          />
          {appointment && (
            <SelectField label="סטטוס" options={statusOptions} {...register('status')} />
          )}
        </div>
        {purpose === 'intake' && (
          <p className="rounded-xl bg-mint/50 px-4 py-3 text-sm text-on-mint">
            פגישת היכרות ותשאול מתקיימת תמיד פרונטלית, למילוי טופס התשאול יחד.
          </p>
        )}
        {errors.root && (
          <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">
            {errors.root.message}
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'השמירה מתבצעת…' : submitLabel}
          </Button>
          <ButtonLink to={cancelTo} variant="ghost">
            ביטול
          </ButtonLink>
        </div>
      </form>
    </Card>
  )
}
