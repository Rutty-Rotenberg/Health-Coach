import { useState } from 'react'
import { useForm, useWatch, type Control, type UseFormRegister } from 'react-hook-form'
import { SaveBar, type SaveResult } from '@/components/common/SaveBar'
import { Card } from '@/components/ui/Card'
import { CheckboxField } from '@/components/ui/CheckboxField'
import { TextAreaField } from '@/components/ui/TextAreaField'
import { TextField } from '@/components/ui/TextField'
import type { Client } from '@/features/clients/types'
import { useUnsavedChangesWarning } from '@/hooks/useUnsavedChangesWarning'
import { formatHebrewDate } from '@/utils/date'
import { saveAnswers } from './questionnairesService'
import type { Answers, FormDefinition, FormField } from './types'

interface QuestionnaireFormProps {
  client: Client
  form: FormDefinition
  savedAnswers: Answers
}

export function QuestionnaireForm({ client, form, savedAnswers }: QuestionnaireFormProps) {
  const [result, setResult] = useState<SaveResult>(null)
  const sections = form.sections.filter(
    (section) => !section.hiddenFor || section.hiddenFor !== client.gender,
  )
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isSubmitting },
  } = useForm<Answers>({
    defaultValues: {
      ...Object.fromEntries(
        sections.flatMap((section) =>
          section.fields.map((field) => [field.id, field.type === 'check' ? false : '']),
        ),
      ),
      // Also keeps answers of sections that are hidden now, so saving does not erase them.
      ...savedAnswers,
    },
  })
  useUnsavedChangesWarning(isDirty)

  async function onSubmit(answers: Answers) {
    setResult(null)
    try {
      await saveAnswers(client.id, form.key, answers)
      // Keeps anything typed while the save was in progress, still marked as unsaved.
      reset(answers, { keepValues: true })
      setResult('saved')
    } catch (error) {
      console.error('Saving the form failed', error)
      setResult('failed')
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      {sections.length > 3 && (
        <nav aria-label="מעבר מהיר בין חלקי הטופס" className="flex flex-wrap gap-2">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' })}
              className="min-h-9 rounded-full border border-line px-3 text-sm hover:bg-mint"
            >
              {section.title}
            </button>
          ))}
        </nav>
      )}
      {sections.map((section) => (
        <Card key={section.id} id={section.id} className="scroll-mt-20">
          <h2 className="text-xl">{section.title}</h2>
          {section.description && <p className="mt-1 text-muted">{section.description}</p>}
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {section.fields.map((field) => (
              <QuestionField key={field.id} field={field} register={register} control={control} />
            ))}
          </div>
        </Card>
      ))}
      <SaveBar label="שמירת הטופס" isDirty={isDirty} isSubmitting={isSubmitting} result={result} />
    </form>
  )
}

interface QuestionFieldProps {
  field: FormField
  register: UseFormRegister<Answers>
  control: Control<Answers>
}

function QuestionField({ field, register, control }: QuestionFieldProps) {
  const { id, label, hint, type } = field
  switch (type) {
    case 'long':
      return <TextAreaField label={label} hint={hint} className="sm:col-span-2" {...register(id)} />
    case 'check':
      return <CheckboxField label={label} hint={hint} {...register(id)} />
    case 'date':
      return (
        <div>
          <TextField label={label} type="date" {...register(id)} />
          <HebrewDate id={id} control={control} />
        </div>
      )
    case 'text':
      return <TextField label={label} autoComplete="off" {...register(id)} />
  }
}

/** The Hebrew date that matches a date field, as on the coach's paper forms. */
function HebrewDate({ id, control }: { id: string; control: Control<Answers> }) {
  const value = useWatch({ control, name: id })
  if (typeof value !== 'string' || !value) return null
  return <p className="mt-1 text-sm text-muted">{formatHebrewDate(value)}</p>
}
