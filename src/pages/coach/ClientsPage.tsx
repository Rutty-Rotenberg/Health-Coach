import { UserPlus } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '@/components/common/PageHeader'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StatusMessage'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ClientCard } from '@/features/clients/ClientCard'
import { ClientFilters } from '@/features/clients/ClientFilters'
import { fetchClients } from '@/features/clients/clientsService'
import { filterClients, type StatusFilter } from '@/features/clients/filterClients'
import type { Client } from '@/features/clients/types'
import { useAsyncData } from '@/hooks/useAsyncData'
import { paths } from '@/lib/paths'

export function ClientsPage() {
  const { state, retry } = useAsyncData(fetchClients)

  return (
    <>
      <PageHeader
        title="ניהול מתאמנים"
        description="כל המתאמנים והמתאמנות במקום אחד"
        actions={
          <ButtonLink to={paths.coach.newClient}>
            <UserPlus aria-hidden className="size-5" />
            הוספת תיק אישי
          </ButtonLink>
        }
      />
      {state.status === 'loading' && <LoadingState />}
      {state.status === 'error' && (
        <ErrorState message="לא הצלחנו לטעון את רשימת המתאמנים." onRetry={retry} />
      )}
      {state.status === 'success' &&
        (state.data.length > 0 ? (
          <ClientList clients={state.data} />
        ) : (
          <EmptyState
            title="עדיין אין מתאמנים"
            description="כאן יופיעו המתאמנים והמתאמנות. אפשר להתחיל בהוספת התיק האישי הראשון."
          />
        ))}
    </>
  )
}

function ClientList({ clients }: { clients: Client[] }) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<StatusFilter>('all')
  const visibleClients = filterClients(clients, search, status)

  return (
    <>
      <ClientFilters
        clients={clients}
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
      />
      {visibleClients.length > 0 ? (
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visibleClients.map((client) => (
            <li key={client.id}>
              <ClientCard client={client} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title="לא נמצאו מתאמנים" description="אפשר לשנות את החיפוש או את הסינון." />
      )}
    </>
  )
}
