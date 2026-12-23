import { CalendarPlus, ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useState } from 'react'
import { useSearchParams } from 'react-router'
import { PageHeader } from '@/components/common/PageHeader'
import { ErrorState, LoadingState } from '@/components/common/StatusMessage'
import { Button } from '@/components/ui/Button'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Card } from '@/components/ui/Card'
import { SelectField } from '@/components/ui/SelectField'
import { AppointmentItem } from '@/features/appointments/AppointmentItem'
import { fetchAppointments } from '@/features/appointments/appointmentsService'
import {
  appointmentStatuses,
  appointmentStatusLabels,
  type Appointment,
} from '@/features/appointments/types'
import { WeekStrip } from '@/features/appointments/WeekStrip'
import { useAsyncData } from '@/hooks/useAsyncData'
import { paths } from '@/lib/paths'
import { addDays, formatDate, isIsoDate, startOfWeek, toDateInputValue } from '@/utils/date'

const statusOptions = [
  { value: 'all', label: 'כל הסטטוסים' },
  ...appointmentStatuses.map((value) => ({ value, label: appointmentStatusLabels[value] })),
]

export function CalendarPage() {
  // The week is kept in the address, so "back" returns to the same week.
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = searchParams.get('week') ?? ''
  const thisWeek = startOfWeek(toDateInputValue(new Date()))
  const weekStart = isIsoDate(requested) ? startOfWeek(requested) : thisWeek
  const weekEnd = addDays(weekStart, 6)

  const { state, retry } = useAsyncData(
    useCallback(() => fetchAppointments(weekStart, weekEnd), [weekStart, weekEnd]),
  )
  const showWeek = (week: string) => setSearchParams({ week }, { replace: true })

  return (
    <>
      <PageHeader
        title="יומן פגישות"
        actions={
          <ButtonLink to={paths.coach.newAppointment()}>
            <CalendarPlus aria-hidden className="size-5" />
            קביעת פגישה
          </ButtonLink>
        }
      />
      <Card className="flex flex-col gap-6 max-sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl">
            {formatDate(weekStart)} עד {formatDate(weekEnd)}
          </h2>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              className="px-3"
              aria-label="השבוע הקודם"
              onClick={() => showWeek(addDays(weekStart, -7))}
            >
              <ChevronRight aria-hidden className="size-5" />
            </Button>
            <Button
              variant="ghost"
              disabled={weekStart === thisWeek}
              onClick={() => showWeek(thisWeek)}
            >
              השבוע
            </Button>
            <Button
              variant="ghost"
              className="px-3"
              aria-label="השבוע הבא"
              onClick={() => showWeek(addDays(weekStart, 7))}
            >
              <ChevronLeft aria-hidden className="size-5" />
            </Button>
          </div>
        </div>
        {state.status === 'loading' && <LoadingState />}
        {state.status === 'error' && (
          <ErrorState message="לא הצלחנו לטעון את הפגישות." onRetry={retry} />
        )}
        {state.status === 'success' && (
          <Week key={weekStart} weekStart={weekStart} appointments={state.data} />
        )}
      </Card>
    </>
  )
}

function Week({ weekStart, appointments }: { weekStart: string; appointments: Appointment[] }) {
  const [day, setDay] = useState<string | null>(null)
  const [status, setStatus] = useState('all')
  const visible = appointments.filter(
    (appointment) =>
      (!day || appointment.date === day) && (status === 'all' || appointment.status === status),
  )

  return (
    <>
      <WeekStrip
        weekStart={weekStart}
        appointments={appointments}
        selectedDay={day}
        onSelectDay={setDay}
      />
      <SelectField
        label="סינון לפי סטטוס"
        className="max-w-60"
        options={statusOptions}
        value={status}
        onChange={(event) => setStatus(event.target.value)}
      />
      {visible.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {visible.map((appointment) => (
            <li key={appointment.id}>
              <AppointmentItem appointment={appointment} showClient />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-8 text-center text-muted">
          {appointments.length > 0 ? 'אין פגישות שמתאימות לסינון.' : 'אין פגישות בשבוע הזה.'}
        </p>
      )}
    </>
  )
}
