import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/Button'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Card } from '@/components/ui/Card'
import { SelectField } from '@/components/ui/SelectField'
import { TextField } from '@/components/ui/TextField'
import { clientSchema, type ClientFormValues } from './clientSchema'
import { clientStatuses, clientStatusLabels, genderLabels, genders, type Client } from './types'

const statusOptions = clientStatuses.map((value) => ({ value, label: clientStatusLabels[value] }))
const genderOptions = [
  { value: '', label: 'יש לבחור' },
  ...genders.map((value) => ({ value, label: genderLabels[value] })),
]

interface ClientFormProps {
  /** The client to edit. Leave out to add a new one. */
  client?: Client
  submitLabel: string
  cancelTo: string
  onSave: (values: ClientFormValues) => Promise<void>
}

export function ClientForm({ client, submitLabel, cancelTo, onSave }: ClientFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ClientFormValues>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      fullName: client?.fullName ?? '',
      phone: client?.phone ?? '',
      email: client?.email ?? '',
      birthDate: client?.birthDate ?? '',
      city: client?.city ?? '',
      gender: client?.gender ?? undefined,
      status: client?.status ?? 'intake',
    },
  })

  async function onSubmit(values: ClientFormValues) {
    try {
      await onSave(values)
    } catch (error) {
      console.error('Saving the client failed', error)
      setError('root', { message: 'לא הצלחנו לשמור את הפרטים. אפשר לנסות שוב.' })
    }
  }

  return (
    <Card className="max-w-3xl">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label="שם מלא (חובה)"
            autoComplete="off"
            error={errors.fullName?.message}
            {...register('fullName')}
          />
          <TextField
            label="טלפון (חובה)"
            type="tel"
            dir="ltr"
            autoComplete="off"
            error={errors.phone?.message}
            {...register('phone')}
          />
          <TextField
            label="דוא״ל"
            type="email"
            dir="ltr"
            autoComplete="off"
            error={errors.email?.message}
            {...register('email')}
          />
          <TextField
            label="תאריך לידה"
            type="date"
            error={errors.birthDate?.message}
            {...register('birthDate')}
          />
          <TextField
            label="עיר"
            autoComplete="off"
            error={errors.city?.message}
            {...register('city')}
          />
          <SelectField
            label="מין (חובה)"
            options={genderOptions}
            error={errors.gender?.message}
            {...register('gender')}
          />
          <SelectField label="סטטוס" options={statusOptions} {...register('status')} />
        </div>
        {errors.root && (
          <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">
            {errors.root.message}
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'השמירה מתבצעת…' : submitLabel}
          </Button>
          <ButtonLink to={cancelTo} variant="ghost">
            ביטול
          </ButtonLink>
        </div>
      </form>
    </Card>
  )
}
