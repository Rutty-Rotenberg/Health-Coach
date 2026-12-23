export const clientStatuses = ['intake', 'active', 'follow_up', 'completed'] as const

export type ClientStatus = (typeof clientStatuses)[number]

export const clientStatusLabels: Record<ClientStatus, string> = {
  intake: 'שלב היכרות',
  active: 'בתהליך פעיל',
  follow_up: 'נדרש מעקב',
  completed: 'התהליך הסתיים',
}

export const genders = ['female', 'male'] as const

export type Gender = (typeof genders)[number]

export const genderLabels: Record<Gender, string> = { female: 'אישה', male: 'גבר' }

export interface Client {
  id: string
  fullName: string
  phone: string
  email: string | null
  /** YYYY-MM-DD */
  birthDate: string | null
  city: string | null
  /** Null for clients that were added before this field existed. */
  gender: Gender | null
  status: ClientStatus
}
