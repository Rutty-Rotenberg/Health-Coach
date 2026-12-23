export const appointmentTypes = ['in_person', 'zoom', 'phone'] as const
export type AppointmentType = (typeof appointmentTypes)[number]

export const appointmentTypeLabels: Record<AppointmentType, string> = {
  in_person: 'פרונטלית',
  zoom: 'זום',
  phone: 'טלפון',
}

export const appointmentStatuses = ['scheduled', 'completed', 'cancelled', 'postponed'] as const
export type AppointmentStatus = (typeof appointmentStatuses)[number]

export const appointmentStatusLabels: Record<AppointmentStatus, string> = {
  scheduled: 'מתוכננת',
  completed: 'התקיימה',
  cancelled: 'בוטלה',
  postponed: 'נדחתה',
}

/** The steps of the coaching process, in order. Each has its own guiding questions. */
export const appointmentPurposes = [
  'intake',
  'first_call',
  'guidance',
  'stage_two',
  'stage_three',
  'summary',
  'short_call',
  'other',
] as const
export type AppointmentPurpose = (typeof appointmentPurposes)[number]

export const appointmentPurposeLabels: Record<AppointmentPurpose, string> = {
  intake: 'היכרות ותשאול',
  first_call: 'שיחת ליווי ראשונה',
  guidance: 'מתן הנחיות',
  stage_two: 'מעבר משלב א׳ לשלב ב׳',
  stage_three: 'מעבר משלב ב׳ לשלב ג׳',
  summary: 'שיחת סיכום',
  short_call: 'שיחה קצרה או התכתבות',
  other: 'פגישה אחרת',
}

export interface Appointment {
  id: string
  client: { id: string; fullName: string }
  purpose: AppointmentPurpose
  type: AppointmentType
  status: AppointmentStatus
  /** YYYY-MM-DD */
  date: string
  /** HH:MM */
  startTime: string
  durationMinutes: number
}
