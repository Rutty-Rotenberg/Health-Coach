import { ChevronLeft } from 'lucide-react'
import { useCallback } from 'react'
import { Link } from 'react-router'
import { ErrorState, LoadingState } from '@/components/common/StatusMessage'
import { Card } from '@/components/ui/Card'
import { useAsyncData } from '@/hooks/useAsyncData'
import { paths } from '@/lib/paths'
import { formatDate, toDateInputValue } from '@/utils/date'
import { forms } from './forms'
import { fetchFormDates } from './questionnairesService'
import { formKeys } from './types'

/** Links to the forms of one client, with the date each was last updated. */
export function QuestionnaireList({ clientId }: { clientId: string }) {
  const { state, retry } = useAsyncData(useCallback(() => fetchFormDates(clientId), [clientId]))

  if (state.status === 'loading') return <LoadingState />
  if (state.status === 'error') {
    return <ErrorState message="לא הצלחנו לטעון את הטפסים." onRetry={retry} />
  }

  return (
    <Card>
      <h2 className="text-xl">תשאול ואבחנה</h2>
      <p className="mt-1 mb-5 text-sm text-muted">גלוי למאמנת בלבד</p>
      <ul className="grid gap-4 md:grid-cols-3">
        {formKeys.map((key) => {
          const updatedAt = state.data[key]
          return (
            <li key={key}>
              <Link
                to={paths.coach.clientForm(clientId, key)}
                className="flex h-full items-center justify-between gap-2 rounded-xl bg-surface-low p-4 hover:bg-mint/50"
              >
                <span>
                  <span className="block font-medium">{forms[key].title}</span>
                  <span className="text-sm text-muted">
                    {updatedAt
                      ? `עודכן ב-${formatDate(toDateInputValue(new Date(updatedAt)))}`
                      : 'עדיין לא מולא'}
                  </span>
                </span>
                <ChevronLeft aria-hidden className="size-5 shrink-0 text-primary" />
              </Link>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
