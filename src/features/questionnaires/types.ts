import type { Gender } from '@/features/clients/types'

export const formKeys = ['intake', 'blood_tests', 'diagnosis'] as const

export type FormKey = (typeof formKeys)[number]

export interface FormField {
  /** Key of the answer in the database. Never change it once the form is in use. */
  id: string
  label: string
  hint?: string
  type: 'text' | 'long' | 'date' | 'check'
}

export interface FormSection {
  id: string
  title: string
  description?: string
  fields: FormField[]
  /** The section is hidden for clients of this gender. */
  hiddenFor?: Gender
}

export interface FormDefinition {
  key: FormKey
  title: string
  description: string
  sections: FormSection[]
}

export type Answers = Record<string, string | boolean>
