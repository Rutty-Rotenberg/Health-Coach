import { useId, type ComponentProps, type ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface TextFieldProps extends ComponentProps<'input'> {
  label: string
  error?: string
  /** Shown next to the label, e.g. a "forgot password" link. */
  labelAction?: ReactNode
  /** Small button placed inside the input, at its left edge. */
  endButton?: ReactNode
}

/** Labelled input with an accessible error message. Works with React Hook Form's register(). */
export function TextField({
  label,
  error,
  labelAction,
  endButton,
  id,
  className,
  ...props
}: TextFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={inputId} className="text-sm font-medium">
          {label}
        </label>
        {labelAction}
      </div>
      <div className="relative">
        {/* text-right keeps left-to-right values, such as emails, aligned with the label. */}
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'min-h-11 w-full rounded-xl border bg-surface py-2 pr-4 text-right',
            endButton ? 'pl-12' : 'pl-4',
            error ? 'border-danger' : 'border-line',
          )}
          {...props}
        />
        {endButton && <div className="absolute inset-y-0 left-2 flex items-center">{endButton}</div>}
      </div>
      {error && (
        <p id={errorId} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
