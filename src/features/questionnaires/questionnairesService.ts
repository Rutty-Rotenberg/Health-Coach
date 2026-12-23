import { getSupabase } from '@/lib/supabase'
import type { Answers, FormKey } from './types'

const table = 'questionnaire_answers'

/** Returns an empty object when the form has not been filled in yet. */
export async function fetchAnswers(clientId: string, form: FormKey): Promise<Answers> {
  const { data, error } = await getSupabase()
    .from(table)
    .select('answers')
    .eq('client_id', clientId)
    .eq('form', form)
    .maybeSingle()
    .overrideTypes<{ answers: Answers }, { merge: false }>()
  if (error) throw error
  return data?.answers ?? {}
}

/** When each form was last saved. Forms that were never filled in are missing. */
export async function fetchFormDates(clientId: string): Promise<Partial<Record<FormKey, string>>> {
  const { data, error } = await getSupabase()
    .from(table)
    .select('form, updated_at')
    .eq('client_id', clientId)
    .overrideTypes<Array<{ form: FormKey; updated_at: string }>, { merge: false }>()
  if (error) throw error
  return Object.fromEntries(data.map((row) => [row.form, row.updated_at]))
}

export async function saveAnswers(clientId: string, form: FormKey, answers: Answers): Promise<void> {
  const { error } = await getSupabase()
    .from(table)
    .upsert({ client_id: clientId, form, answers }, { onConflict: 'client_id,form' })
    .select('form')
    .single()
  if (error) throw error
}
