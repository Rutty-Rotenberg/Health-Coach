import { useId, type ComponentProps } from 'react'
import { cn } from '@/utils/cn'

interface SelectFieldProps extends ComponentProps<'select'> {
  label: string
  error?: string
  options: Array<{ value: string; label: string }>
}

/** Labelled drop-down list. Works with React Hook Form's register(). */
export function SelectField({ label, error, options, id, className, ...props }: SelectFieldProps) {
  const generatedId = useId()
  const selectId = id ?? generatedId
  const errorId = `${selectId}-error`

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={selectId} className="text-sm font-medium">
        {label}
      </label>
      <select
        id={selectId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'min-h-11 w-full rounded-xl border bg-surface px-4 py-2',
          error ? 'border-danger' : 'border-line',
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={errorId} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
