import { Leaf } from 'lucide-react'
import { Link } from 'react-router'

interface LogoProps {
  to: string
  subtitle?: string
}

export function Logo({ to, subtitle }: LogoProps) {
  return (
    <Link to={to} className="flex items-center gap-2">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-mint text-on-mint">
        <Leaf aria-hidden className="size-5" />
      </span>
      <span className="flex flex-col">
        <span className="font-heading text-lg leading-tight font-bold">פשוט לחיות טבעי</span>
        {subtitle && <span className="text-xs text-muted">{subtitle}</span>}
      </span>
    </Link>
  )
}
