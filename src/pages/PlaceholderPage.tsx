import { EmptyState } from '@/components/common/StatusMessage'
import { PageHeader } from '@/components/common/PageHeader'

/** Temporary page for routes whose feature has not been built yet. Delete when none are left. */
export function PlaceholderPage({ title }: { title: string }) {
  return (
    <>
      <PageHeader title={title} />
      <EmptyState title="העמוד בבנייה" description="התוכן של העמוד הזה יתווסף בהמשך." />
    </>
  )
}
