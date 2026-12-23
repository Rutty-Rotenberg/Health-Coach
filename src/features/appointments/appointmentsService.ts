import { getSupabase } from '@/lib/supabase'
import type { AppointmentFormValues } from './appointmentSchema'
import type { Appointment, AppointmentPurpose, AppointmentStatus, AppointmentType } from './types'

const table = 'appointments'
const columns =
  'id, purpose, type, status, date, start_time, duration_minutes, client:clients(id, full_name)'

interface AppointmentRow {
  id: string
  purpose: AppointmentPurpose
  type: AppointmentType
  status: AppointmentStatus
  date: string
  start_time: string
  duration_minutes: number
  client: { id: string; full_name: string }
}

function toAppointment(row: AppointmentRow): Appointment {
  return {
    id: row.id,
    client: { id: row.client.id, fullName: row.client.full_name },
    purpose: row.purpose,
    type: row.type,
    status: row.status,
    date: row.date,
    // The database returns HH:MM:SS.
    startTime: row.start_time.slice(0, 5),
    durationMinutes: row.duration_minutes,
  }
}

function toRow(values: AppointmentFormValues) {
  return {
    client_id: values.clientId,
    purpose: values.purpose,
    type: values.type,
    status: values.status,
    date: values.date,
    start_time: values.startTime,
    duration_minutes: Number(values.durationMinutes),
  }
}

/** Appointments between two dates, both included, from the earliest to the latest. */
export async function fetchAppointments(from: string, to: string): Promise<Appointment[]> {
  const { data, error } = await getSupabase()
    .from(table)
    .select(columns)
    .gte('date', from)
    .lte('date', to)
    .order('date')
    .order('start_time')
    .overrideTypes<AppointmentRow[], { merge: false }>()
  if (error) throw error
  return data.map(toAppointment)
}

/** All the appointments of one client, from the latest to the earliest. */
export async function fetchClientAppointments(clientId: string): Promise<Appointment[]> {
  const { data, error } = await getSupabase()
    .from(table)
    .select(columns)
    .eq('client_id', clientId)
    .order('date', { ascending: false })
    .order('start_time', { ascending: false })
    .overrideTypes<AppointmentRow[], { merge: false }>()
  if (error) throw error
  return data.map(toAppointment)
}

/** Returns null when there is no such appointment. */
export async function fetchAppointment(id: string): Promise<Appointment | null> {
  const { data, error } = await getSupabase()
    .from(table)
    .select(columns)
    .eq('id', id)
    .maybeSingle()
    .overrideTypes<AppointmentRow, { merge: false }>()
  // 22P02: the id in the address is not a valid UUID.
  if (error?.code === '22P02') return null
  if (error) throw error
  return data && toAppointment(data)
}

export async function createAppointment(values: AppointmentFormValues): Promise<void> {
  const { error } = await getSupabase().from(table).insert(toRow(values)).select('id').single()
  if (error) throw error
}

export async function updateAppointment(id: string, values: AppointmentFormValues): Promise<void> {
  const { error } = await getSupabase()
    .from(table)
    .update(toRow(values))
    .eq('id', id)
    .select('id')
    .single()
  if (error) throw error
}

export async function updateAppointmentStatus(id: string, status: AppointmentStatus): Promise<void> {
  const { error } = await getSupabase()
    .from(table)
    .update({ status })
    .eq('id', id)
    .select('id')
    .single()
  if (error) throw error
}
