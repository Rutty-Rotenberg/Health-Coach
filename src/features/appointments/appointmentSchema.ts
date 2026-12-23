import { z } from 'zod'
import { appointmentPurposes, appointmentStatuses, appointmentTypes } from './types'

export const appointmentSchema = z
  .object({
    clientId: z.string().min(1, 'יש לבחור מתאמן או מתאמנת'),
    purpose: z.enum(appointmentPurposes, 'יש לבחור את מטרת הפגישה'),
    type: z.enum(appointmentTypes),
    status: z.enum(appointmentStatuses),
    date: z.iso.date('יש לבחור תאריך'),
    startTime: z.string().regex(/^\d{2}:\d{2}$/, 'יש לבחור שעה'),
    // The value of a <select> is always text.
    durationMinutes: z.string().regex(/^\d+$/),
  })
  .refine(({ purpose, type }) => purpose !== 'intake' || type === 'in_person', {
    path: ['type'],
    message: 'פגישת היכרות ותשאול חייבת להיות פרונטלית',
  })

export type AppointmentFormValues = z.infer<typeof appointmentSchema>
