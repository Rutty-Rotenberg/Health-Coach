import { ArrowRight } from 'lucide-react'
import { useCallback } from 'react'
import { Link, useParams } from 'react-router'
import { PageHeader } from '@/components/common/PageHeader'
import { ErrorState, LoadingState } from '@/components/common/StatusMessage'
import { ClientLoader } from '@/features/clients/ClientLoader'
import type { Client } from '@/features/clients/types'
import { forms } from '@/features/questionnaires/forms'
import { QuestionnaireForm } from '@/features/questionnaires/QuestionnaireForm'
import { fetchAnswers } from '@/features/questionnaires/questionnairesService'
import { formKeys, type FormKey } from '@/features/questionnaires/types'
import { useAsyncData } from '@/hooks/useAsyncData'
import { paths } from '@/lib/paths'
import { NotFoundPage } from '@/pages/NotFoundPage'

export function QuestionnairePage() {
  const { formKey } = useParams()
  const key = formKeys.find((candidate) => candidate === formKey)
  if (!key) return <NotFoundPage />

  return <ClientLoader>{(client) => <Questionnaire client={client} formKey={key} />}</ClientLoader>
}

function Questionnaire({ client, formKey }: { client: Client; formKey: FormKey }) {
  const form = forms[formKey]
  const { state, retry } = useAsyncData(
    useCallback(() => fetchAnswers(client.id, formKey), [client.id, formKey]),
  )

  return (
    <>
      <Link
        to={paths.coach.client(client.id)}
        className="mb-4 inline-flex min-h-11 items-center gap-2 text-muted hover:text-primary"
      >
        <ArrowRight aria-hidden className="size-5" />
        חזרה לתיק של {client.fullName}
      </Link>
      <PageHeader title={`${form.title}: ${client.fullName}`} description={form.description} />
      {state.status === 'loading' && <LoadingState />}
      {state.status === 'error' && (
        <ErrorState message="לא הצלחנו לטעון את הטופס." onRetry={retry} />
      )}
      {state.status === 'success' && (
        <QuestionnaireForm key={formKey} client={client} form={form} savedAnswers={state.data} />
      )}
    </>
  )
}
