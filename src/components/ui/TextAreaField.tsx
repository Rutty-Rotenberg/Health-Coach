import { useId, type ComponentProps } from 'react'
import { cn } from '@/utils/cn'

interface TextAreaFieldProps extends ComponentProps<'textarea'> {
  label: string
  hint?: string
}

/** Labelled multi-line input that grows with its content. Works with register(). */
export function TextAreaField({ label, hint, id, className, ...props }: TextAreaFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const hintId = `${inputId}-hint`

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={inputId} className="text-sm font-medium">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-sm text-muted">
          {hint}
        </p>
      )}
      <textarea
        id={inputId}
        rows={3}
        aria-describedby={hint ? hintId : undefined}
        className="field-sizing-content min-h-24 w-full rounded-xl border border-line bg-surface px-4 py-2"
        {...props}
      />
    </div>
  )
}
