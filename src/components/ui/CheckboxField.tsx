import type { ComponentProps } from 'react'

interface CheckboxFieldProps extends ComponentProps<'input'> {
  label: string
  hint?: string
}

export function CheckboxField({ label, hint, ...props }: CheckboxFieldProps) {
  return (
    <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-xl bg-surface-low p-4 hover:bg-mint/50">
      <input type="checkbox" className="mt-1 size-5 shrink-0 accent-primary" {...props} />
      <span className="min-w-0">
        <span className="block font-medium break-words">
          <bdi>{label}</bdi>
        </span>
        {hint && <span className="block text-sm text-muted">{hint}</span>}
      </span>
    </label>
  )
}
