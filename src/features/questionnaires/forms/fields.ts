import type { FormField } from '../types'

/** Short ways to write the fields of a form. */
export const text = (id: string, label: string, hint?: string): FormField => ({
  id,
  label,
  hint,
  type: 'text',
})
export const long = (id: string, label: string, hint?: string): FormField => ({
  id,
  label,
  hint,
  type: 'long',
})
export const date = (id: string, label: string): FormField => ({ id, label, type: 'date' })
export const check = (id: string, label: string, hint?: string): FormField => ({
  id,
  label,
  hint,
  type: 'check',
})
