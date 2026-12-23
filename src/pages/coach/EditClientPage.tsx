import { useNavigate } from 'react-router'
import { PageHeader } from '@/components/common/PageHeader'
import { ClientForm } from '@/features/clients/ClientForm'
import { ClientLoader } from '@/features/clients/ClientLoader'
import { updateClient } from '@/features/clients/clientsService'
import { paths } from '@/lib/paths'

export function EditClientPage() {
  const navigate = useNavigate()

  return (
    <ClientLoader>
      {(client) => (
        <>
          <PageHeader title="עריכת פרטים" description={client.fullName} />
          <ClientForm
            client={client}
            submitLabel="שמירת השינויים"
            cancelTo={paths.coach.client(client.id)}
            onSave={async (values) => {
              await updateClient(client.id, values)
              await navigate(paths.coach.client(client.id), { replace: true })
            }}
          />
        </>
      )}
    </ClientLoader>
  )
}
