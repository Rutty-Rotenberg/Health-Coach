import { cn } from '@/utils/cn'

/** A circle with the initials of the client. */
export function ClientAvatar({ name, className }: { name: string; className?: string }) {
  const words = name.trim().split(/\s+/)
  const initials = [words[0], words.length > 1 ? words[words.length - 1] : '']
    .map((word) => word.charAt(0))
    .join('')

  return (
    <span
      aria-hidden
      className={cn(
        'flex size-12 shrink-0 items-center justify-center rounded-full bg-mint font-heading text-lg font-bold text-on-mint',
        className,
      )}
    >
      {initials}
    </span>
  )
}
