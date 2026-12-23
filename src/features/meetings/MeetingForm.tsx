import { Eye, Lock } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { SaveBar, type SaveResult } from '@/components/common/SaveBar'
import { Card } from '@/components/ui/Card'
import { CheckboxField } from '@/components/ui/CheckboxField'
import { TextAreaField } from '@/components/ui/TextAreaField'
import type { Appointment } from '@/features/appointments/types'
import { useUnsavedChangesWarning } from '@/hooks/useUnsavedChangesWarning'
import { guidingQuestions } from './guidingQuestions'
import { saveDocumentation, type MeetingDocumentation } from './meetingsService'

interface MeetingFormProps {
  appointment: Appointment
  documentation: MeetingDocumentation
}

export function MeetingForm({ appointment, documentation }: MeetingFormProps) {
  const [result, setResult] = useState<SaveResult>(null)
  const questions = guidingQuestions[appointment.purpose]
  const {
    register,
    handleSubmit,
    reset,
    formState: { isDirty, isSubmitting },
  } = useForm<MeetingDocumentation>({
    defaultValues: {
      ...documentation,
      answers: {
        ...Object.fromEntries(questions.map(({ id }) => [id, ''])),
        // Also keeps answers from before the purpose of the meeting was changed.
        ...documentation.answers,
      },
    },
  })
  useUnsavedChangesWarning(isDirty)

  async function onSubmit(values: MeetingDocumentation) {
    setResult(null)
    try {
      await saveDocumentation(appointment.id, values)
      // Keeps anything typed while the save was in progress, still marked as unsaved.
      reset(values, { keepValues: true })
      setResult('saved')
    } catch (error) {
      console.error('Saving the meeting failed', error)
      setResult('failed')
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <Card>
        <h2 className="flex items-center gap-2 text-xl">
          <Eye aria-hidden className="size-5 text-primary" />
          סיכום הפגישה
        </h2>
        <p className="mt-1 mb-5 text-sm text-muted">
          החלק הזה מיועד גם למתאמנים, ויוצג להם רק אם יסומן שהוא משותף.
        </p>
        <div className="flex flex-col gap-5">
          <TextAreaField label="מטרת הפגישה" {...register('objective')} />
          <TextAreaField label="נושאים שתוכננו מראש" {...register('plannedTopics')} />
          <TextAreaField label="מה בוצע בפועל" {...register('activities')} />
          <TextAreaField label="סיכום ומסקנות" {...register('summary')} />
          <TextAreaField label="משימות להמשך" {...register('followUpTasks')} />
          <CheckboxField
            label="לשתף את הסיכום באזור האישי"
            hint="הסיכום יוצג שם כשהאזור האישי ייפתח"
            {...register('isShared')}
          />
        </div>
      </Card>
      <Card className="border-beige! bg-beige/25!">
        <h2 className="flex items-center gap-2 text-xl">
          <Lock aria-hidden className="size-5 text-on-beige" />
          לעיני המאמנת בלבד
        </h2>
        <p className="mt-1 mb-5 text-sm text-muted">החלק הזה לא יוצג למתאמנים בשום שלב.</p>
        <div className="flex flex-col gap-5">
          {questions.map(({ id, label }) => (
            <TextAreaField key={id} label={label} {...register(`answers.${id}`)} />
          ))}
          <TextAreaField label="הערות פנימיות" {...register('privateNotes')} />
        </div>
      </Card>
      <SaveBar
        label="שמירת התיעוד"
        isDirty={isDirty}
        isSubmitting={isSubmitting}
        result={result}
      />
    </form>
  )
}
