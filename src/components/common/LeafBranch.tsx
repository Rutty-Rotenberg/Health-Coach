import { cn } from '@/utils/cn'

/** Decorative branch from the Stitch designs. Position and colour it with className. */
export function LeafBranch({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden
      className={cn('pointer-events-none absolute', className)}
    >
      <path d="M14 12C34 36 58 56 94 72" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M46 40C48 20 62 10 82 10C80 30 66 40 46 40Z" fill="currentColor" fillOpacity="0.45" />
      <path d="M66 58C46 62 34 76 36 96C56 94 68 78 66 58Z" fill="currentColor" fillOpacity="0.35" />
    </svg>
  )
}
