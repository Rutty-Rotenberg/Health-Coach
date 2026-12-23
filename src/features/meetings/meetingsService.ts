import { getSupabase } from '@/lib/supabase'

export interface MeetingDocumentation {
  /** Meant for the client, who will see it only when isShared is true. */
  objective: string
  plannedTopics: string
  activities: string
  summary: string
  followUpTasks: string
  isShared: boolean
  /** For the coach only. Kept in a separate table. */
  privateNotes: string
  answers: Record<string, string>
}

interface NotesRow {
  objective: string
  planned_topics: string
  activities: string
  summary: string
  follow_up_tasks: string
  is_shared: boolean
}

interface PrivateNotesRow {
  notes: string
  answers: Record<string, string>
}

/** Returns empty texts when the meeting has not been documented yet. */
export async function fetchDocumentation(appointmentId: string): Promise<MeetingDocumentation> {
  const supabase = getSupabase()
  const [shared, internal] = await Promise.all([
    supabase
      .from('meeting_notes')
      .select('objective, planned_topics, activities, summary, follow_up_tasks, is_shared')
      .eq('appointment_id', appointmentId)
      .maybeSingle()
      .overrideTypes<NotesRow, { merge: false }>(),
    supabase
      .from('meeting_private_notes')
      .select('notes, answers')
      .eq('appointment_id', appointmentId)
      .maybeSingle()
      .overrideTypes<PrivateNotesRow, { merge: false }>(),
  ])
  if (shared.error) throw shared.error
  if (internal.error) throw internal.error

  return {
    objective: shared.data?.objective ?? '',
    plannedTopics: shared.data?.planned_topics ?? '',
    activities: shared.data?.activities ?? '',
    summary: shared.data?.summary ?? '',
    followUpTasks: shared.data?.follow_up_tasks ?? '',
    isShared: shared.data?.is_shared ?? false,
    privateNotes: internal.data?.notes ?? '',
    answers: internal.data?.answers ?? {},
  }
}

/** Saves both parts. If one fails the whole save is reported as failed, and is safe to repeat. */
export async function saveDocumentation(
  appointmentId: string,
  documentation: MeetingDocumentation,
): Promise<void> {
  const supabase = getSupabase()
  const results = await Promise.all([
    supabase
      .from('meeting_private_notes')
      .upsert({
        appointment_id: appointmentId,
        notes: documentation.privateNotes,
        answers: documentation.answers,
      })
      .select('appointment_id')
      .single(),
    supabase
      .from('meeting_notes')
      .upsert({
        appointment_id: appointmentId,
        objective: documentation.objective,
        planned_topics: documentation.plannedTopics,
        activities: documentation.activities,
        summary: documentation.summary,
        follow_up_tasks: documentation.followUpTasks,
        is_shared: documentation.isShared,
      })
      .select('appointment_id')
      .single(),
  ])
  for (const { error } of results) if (error) throw error
}
