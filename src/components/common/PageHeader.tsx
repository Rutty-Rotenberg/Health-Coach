import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  description?: string
  /** Buttons shown at the end of the row, e.g. "הוספת מתאמנת". */
  actions?: ReactNode
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <title>{`${title} | פשוט לחיות טבעי`}</title>
        <h1 className="text-3xl md:text-4xl">{title}</h1>
        {description && <p className="mt-2 text-lg text-muted">{description}</p>}
      </div>
      {actions}
    </header>
  )
}
