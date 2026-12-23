import { useCallback, type ReactNode } from 'react'
import { useParams } from 'react-router'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StatusMessage'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { useAsyncData } from '@/hooks/useAsyncData'
import { paths } from '@/lib/paths'
import { fetchClient } from './clientsService'
import type { Client } from './types'

/** Loads the client whose id is in the address, and handles loading, errors and a missing client. */
export function ClientLoader({ children }: { children: (client: Client) => ReactNode }) {
  const { clientId = '' } = useParams()
  const { state, retry } = useAsyncData(useCallback(() => fetchClient(clientId), [clientId]))

  if (state.status === 'loading') return <LoadingState />
  if (state.status === 'error') {
    return <ErrorState message="לא הצלחנו לטעון את הפרטים." onRetry={retry} />
  }
  if (!state.data) {
    return (
      <EmptyState
        title="התיק האישי לא נמצא"
        action={<ButtonLink to={paths.coach.clients}>חזרה לרשימת המתאמנים</ButtonLink>}
      />
    )
  }
  return children(state.data)
}
