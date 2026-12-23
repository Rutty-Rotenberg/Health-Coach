import { z } from 'zod'
import { toDateInputValue } from '@/utils/date'
import { clientStatuses, genders } from './types'

/** Values of the client form. An empty string means that an optional field was left blank. */
export const clientSchema = z.object({
  fullName: z.string().trim().min(2, 'יש להזין שם מלא').max(100, 'השם ארוך מדי'),
  phone: z
    .string()
    .trim()
    .regex(/^(0|\+972[- ]?)\d(?:[- ]?\d){7,8}$/, 'יש להזין מספר טלפון תקין'),
  email: z.string().trim().pipe(z.union([z.literal(''), z.email('יש להזין כתובת דוא״ל תקינה')])),
  birthDate: z
    .string()
    .refine(
      (value) => value === '' || (value >= '1900-01-01' && value <= toDateInputValue(new Date())),
      'יש להזין תאריך לידה תקין',
    ),
  city: z.string().trim().max(100, 'שם העיר ארוך מדי'),
  gender: z.enum(genders, 'יש לבחור גבר או אישה'),
  status: z.enum(clientStatuses),
})

export type ClientFormValues = z.infer<typeof clientSchema>
