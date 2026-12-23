import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

export type SaveResult = 'saved' | 'failed' | null

interface SaveBarProps {
  label: string
  isDirty: boolean
  isSubmitting: boolean
  /** How the last save ended. */
  result: SaveResult
}

/** Submit button of a long form. Stays at the bottom of the screen and tells what is saved. */
export function SaveBar({ label, isDirty, isSubmitting, result }: SaveBarProps) {
  let status = ''
  if (isSubmitting) status = 'השמירה מתבצעת…'
  else if (result === 'failed') status = 'השמירה לא הצליחה. הטקסט עדיין כאן, אפשר לנסות שוב.'
  else if (isDirty) status = 'יש שינויים שלא נשמרו'
  else if (result === 'saved') status = 'הטופס נשמר'

  return (
    <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center gap-4 border-t border-line bg-surface px-4 py-3">
      <Button type="submit" disabled={isSubmitting}>
        {label}
      </Button>
      <p
        role="status"
        className={cn('text-sm', result === 'failed' ? 'text-danger' : 'text-muted')}
      >
        {status}
      </p>
    </div>
  )
}
