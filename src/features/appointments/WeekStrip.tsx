import { cn } from '@/utils/cn'
import { addDays, formatDate, formatWeekday, toDateInputValue } from '@/utils/date'
import type { Appointment } from './types'

const dayLetters = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳']

interface WeekStripProps {
  weekStart: string
  appointments: Appointment[]
  /** Null shows the whole week. */
  selectedDay: string | null
  onSelectDay: (day: string | null) => void
}

/** The seven days of the week. Choosing a day shows only its appointments. */
export function WeekStrip({ weekStart, appointments, selectedDay, onSelectDay }: WeekStripProps) {
  const today = toDateInputValue(new Date())

  return (
    <div role="group" aria-label="סינון לפי יום" className="grid grid-cols-7 gap-1 sm:gap-2">
      {dayLetters.map((letter, index) => {
        const day = addDays(weekStart, index)
        const count = appointments.filter((appointment) => appointment.date === day).length
        const isSelected = day === selectedDay
        return (
          <button
            key={day}
            type="button"
            aria-pressed={isSelected}
            aria-label={`${formatWeekday(day)} ${formatDate(day)}, ${count} פגישות`}
            onClick={() => onSelectDay(isSelected ? null : day)}
            className={cn(
              'flex min-h-20 flex-col items-center justify-center gap-1 rounded-xl border transition-colors',
              isSelected
                ? 'border-primary bg-primary text-white'
                : day === today
                  ? 'border-primary bg-mint text-on-mint'
                  : 'border-transparent bg-surface-low hover:bg-mint/50',
            )}
          >
            <span className="text-xs">{letter}</span>
            <span className="text-lg font-medium">{day.slice(8)}</span>
            <span
              className={cn('size-1.5 rounded-full', count > 0 ? 'bg-current' : 'bg-transparent')}
            />
          </button>
        )
      })}
    </div>
  )
}
