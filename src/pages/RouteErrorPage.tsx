import { ErrorState } from '@/components/common/StatusMessage'

/** Shown when a page crashes, instead of a blank screen. */
export function RouteErrorPage() {
  return (
    <main className="mx-auto max-w-xl px-4 py-20">
      <ErrorState message="אירעה שגיאה בטעינת העמוד." onRetry={() => window.location.reload()} />
    </main>
  )
}
