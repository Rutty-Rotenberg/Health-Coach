import { CircleAlert, Leaf, LoaderCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

export function LoadingState({ label = 'טוען…' }: { label?: string }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-16 text-muted">
      <LoaderCircle aria-hidden className="size-6 animate-spin" />
      {label}
    </div>
  )
}

interface EmptyStateProps {
  title: string
  description?: string
  action?: ReactNode
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <Card className="flex flex-col items-center gap-3 py-14 text-center">
      <span className="rounded-full bg-mint p-4 text-primary">
        <Leaf aria-hidden className="size-7" />
      </span>
      <h2 className="text-xl">{title}</h2>
      {description && <p className="max-w-md text-muted">{description}</p>}
      {action}
    </Card>
  )
}

interface ErrorStateProps {
  message?: string
  onRetry?: () => void
}

export function ErrorState({ message = 'משהו השתבש. אפשר לנסות שוב.', onRetry }: ErrorStateProps) {
  return (
    <Card role="alert" className="flex flex-col items-center gap-4 py-12 text-center">
      <CircleAlert aria-hidden className="size-8 text-danger" />
      <p>{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          ניסיון נוסף
        </Button>
      )}
    </Card>
  )
}
