import { Search } from 'lucide-react'
import { cn } from '@/utils/cn'
import type { StatusFilter } from './filterClients'
import { clientStatuses, clientStatusLabels, type Client } from './types'

interface ClientFiltersProps {
  clients: Client[]
  search: string
  onSearchChange: (search: string) => void
  status: StatusFilter
  onStatusChange: (status: StatusFilter) => void
}

export function ClientFilters({
  clients,
  search,
  onSearchChange,
  status,
  onStatusChange,
}: ClientFiltersProps) {
  const filters: Array<{ value: StatusFilter; label: string; count: number }> = [
    { value: 'all', label: 'הכל', count: clients.length },
    ...clientStatuses.map((value) => ({
      value,
      label: clientStatusLabels[value],
      count: clients.filter((client) => client.status === value).length,
    })),
  ]

  return (
    <div className="mb-6 flex flex-col gap-4">
      <div className="relative max-w-md">
        <Search
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-muted"
        />
        <input
          type="search"
          aria-label="חיפוש מתאמנים"
          placeholder="חיפוש לפי שם, טלפון או עיר"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          className="min-h-11 w-full rounded-full border border-line bg-surface py-2 pr-12 pl-4"
        />
      </div>
      <div role="group" aria-label="סינון לפי סטטוס" className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            aria-pressed={status === filter.value}
            onClick={() => onStatusChange(filter.value)}
            className={cn(
              'min-h-10 rounded-full border px-4 text-sm transition-colors',
              status === filter.value
                ? 'border-primary bg-primary text-white'
                : 'border-line bg-surface hover:bg-mint',
            )}
          >
            {filter.label} ({filter.count})
          </button>
        ))}
      </div>
    </div>
  )
}
