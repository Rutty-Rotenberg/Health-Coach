import { ArrowRight, Pencil } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { LeafBranch } from '@/components/common/LeafBranch'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Card } from '@/components/ui/Card'
import { ClientAppointments } from '@/features/appointments/ClientAppointments'
import { ClientAvatar } from '@/features/clients/ClientAvatar'
import { ClientLoader } from '@/features/clients/ClientLoader'
import { ClientStatusBadge } from '@/features/clients/ClientStatusBadge'
import { genderLabels, type Client } from '@/features/clients/types'
import { QuestionnaireList } from '@/features/questionnaires/QuestionnaireList'
import { paths } from '@/lib/paths'
import { formatDate, getAge } from '@/utils/date'

export function ClientProfilePage() {
  return (
    <>
      <Link
        to={paths.coach.clients}
        className="mb-6 inline-flex min-h-11 items-center gap-2 text-muted hover:text-primary"
      >
        <ArrowRight aria-hidden className="size-5" />
        חזרה לרשימת המתאמנים
      </Link>
      <ClientLoader>{(client) => <ClientProfile client={client} />}</ClientLoader>
    </>
  )
}

function ClientProfile({ client }: { client: Client }) {
  return (
    <div className="flex flex-col gap-6">
      <title>{`${client.fullName} | פשוט לחיות טבעי`}</title>
      <Card className="relative overflow-hidden bg-linear-to-l from-mint/60 to-surface">
        <LeafBranch className="-bottom-6 -left-6 size-36 text-primary/15" />
        <div className="relative flex flex-wrap items-center gap-5">
          <ClientAvatar name={client.fullName} className="size-20 bg-surface text-2xl" />
          <div className="min-w-0 flex-1 basis-48">
            <h1 className="mb-2 text-3xl break-words">{client.fullName}</h1>
            <ClientStatusBadge status={client.status} />
          </div>
          <ButtonLink to={paths.coach.editClient(client.id)} variant="secondary">
            <Pencil aria-hidden className="size-4" />
            עריכת פרטים
          </ButtonLink>
        </div>
      </Card>
      <Card>
        <h2 className="mb-5 text-xl">פרטים אישיים</h2>
        <dl className="grid gap-5 sm:grid-cols-2">
          <Detail label="טלפון">
            <a href={`tel:${client.phone.replace(/[^\d+]/g, '')}`} className="hover:underline">
              <bdi dir="ltr">{client.phone}</bdi>
            </a>
          </Detail>
          <Detail label="דוא״ל">
            {client.email && (
              <a href={`mailto:${client.email}`} className="break-all hover:underline">
                <bdi dir="ltr">{client.email}</bdi>
              </a>
            )}
          </Detail>
          <Detail label="תאריך לידה">
            {client.birthDate && `${formatDate(client.birthDate)} (גיל ${getAge(client.birthDate)})`}
          </Detail>
          <Detail label="עיר">{client.city}</Detail>
          <Detail label="מין">{client.gender && genderLabels[client.gender]}</Detail>
        </dl>
      </Card>
      <ClientAppointments clientId={client.id} />
      <QuestionnaireList clientId={client.id} />
    </div>
  )
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-xl bg-surface-low p-4">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 break-words">{children || 'לא צוין'}</dd>
    </div>
  )
}
