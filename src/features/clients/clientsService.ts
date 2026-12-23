import { getSupabase } from '@/lib/supabase'
import type { ClientFormValues } from './clientSchema'
import type { Client, ClientStatus, Gender } from './types'

const columns = 'id, full_name, phone, email, birth_date, city, gender, status'

interface ClientRow {
  id: string
  full_name: string
  phone: string
  email: string | null
  birth_date: string | null
  city: string | null
  gender: Gender | null
  status: ClientStatus
}

function toClient(row: ClientRow): Client {
  return {
    id: row.id,
    fullName: row.full_name,
    phone: row.phone,
    email: row.email,
    birthDate: row.birth_date,
    city: row.city,
    gender: row.gender,
    status: row.status,
  }
}

function toRow(values: ClientFormValues): Omit<ClientRow, 'id'> {
  return {
    full_name: values.fullName,
    phone: values.phone,
    email: values.email || null,
    birth_date: values.birthDate || null,
    city: values.city || null,
    gender: values.gender,
    status: values.status,
  }
}

export async function fetchClients(): Promise<Client[]> {
  const { data, error } = await getSupabase()
    .from('clients')
    .select(columns)
    .order('full_name')
    .overrideTypes<ClientRow[], { merge: false }>()
  if (error) throw error
  return data.map(toClient)
}

/** Returns null when there is no such client. */
export async function fetchClient(id: string): Promise<Client | null> {
  const { data, error } = await getSupabase()
    .from('clients')
    .select(columns)
    .eq('id', id)
    .maybeSingle()
    .overrideTypes<ClientRow, { merge: false }>()
  // 22P02: the id in the address is not a valid UUID.
  if (error?.code === '22P02') return null
  if (error) throw error
  return data && toClient(data)
}

/** Returns the id of the new client. */
export async function createClient(values: ClientFormValues): Promise<string> {
  const { data, error } = await getSupabase()
    .from('clients')
    .insert(toRow(values))
    .select('id')
    .single()
  if (error) throw error
  return data.id
}

export async function updateClient(id: string, values: ClientFormValues): Promise<void> {
  // single() turns "no row was updated" into an error instead of a silent success.
  const { error } = await getSupabase()
    .from('clients')
    .update(toRow(values))
    .eq('id', id)
    .select('id')
    .single()
  if (error) throw error
}
