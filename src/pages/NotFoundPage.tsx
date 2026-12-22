import { PageHeader } from '@/components/common/PageHeader'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { paths } from '@/lib/paths'

export function NotFoundPage() {
  return (
    <>
      <PageHeader title="העמוד לא נמצא" description="ייתכן שהקישור השתנה או שהוקלד לא נכון." />
      <ButtonLink to={paths.home}>חזרה לדף הבית</ButtonLink>
    </>
  )
}
