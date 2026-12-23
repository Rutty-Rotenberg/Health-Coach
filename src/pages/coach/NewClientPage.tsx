import { useNavigate } from 'react-router'
import { PageHeader } from '@/components/common/PageHeader'
import { ClientForm } from '@/features/clients/ClientForm'
import { createClient } from '@/features/clients/clientsService'
import { paths } from '@/lib/paths'

export function NewClientPage() {
  const navigate = useNavigate()

  return (
    <>
      <PageHeader title="הוספת תיק אישי" description="פתיחת תיק למתאמן או למתאמנת" />
      <ClientForm
        submitLabel="הוספת התיק"
        cancelTo={paths.coach.clients}
        onSave={async (values) => {
          const id = await createClient(values)
          // replace: "back" should lead to the list, not to the form that was already sent.
          await navigate(paths.coach.client(id), { replace: true })
        }}
      />
    </>
  )
}
