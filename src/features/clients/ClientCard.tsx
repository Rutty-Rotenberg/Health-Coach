import { ChevronLeft } from 'lucide-react'
import { Link } from 'react-router'
import { Card } from '@/components/ui/Card'
import { paths } from '@/lib/paths'
import { getAge } from '@/utils/date'
import { ClientAvatar } from './ClientAvatar'
import { ClientStatusBadge } from './ClientStatusBadge'
import type { Client } from './types'

export function ClientCard({ client }: { client: Client }) {
  const details = [client.birthDate && `גיל ${getAge(client.birthDate)}`, client.city]
    .filter(Boolean)
    .join(' · ')

  return (
    <Card className="relative flex h-full flex-col gap-4 transition-colors hover:border-primary">
      <div className="flex items-start gap-3">
        <ClientAvatar name={client.fullName} />
        <div className="min-w-0 flex-1">
          <h2 className="text-lg break-words">
            {/* The ::after layer makes the whole card clickable. */}
            <Link to={paths.coach.client(client.id)} className="after:absolute after:inset-0">
              {client.fullName}
            </Link>
          </h2>
          <p className="text-sm text-muted">
            <bdi dir="ltr">{client.phone}</bdi>
          </p>
          {details && <p className="text-sm break-words text-muted">{details}</p>}
        </div>
      </div>
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-line/60 pt-4">
        <ClientStatusBadge status={client.status} />
        <span aria-hidden className="flex items-center gap-1 text-sm font-medium text-primary">
          לתיק האישי
          <ChevronLeft className="size-4" />
        </span>
      </div>
    </Card>
  )
}
