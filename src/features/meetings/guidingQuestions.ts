import type { AppointmentPurpose } from '@/features/appointments/types'

export interface GuidingQuestion {
  /** Key of the answer in the database. Never change it once it is in use. */
  id: string
  label: string
}

const stageQuestions: GuidingQuestion[] = [
  { id: 'medical_change', label: 'האם חל שינוי במצב הרפואי מאז השיחה הקודמת?' },
  {
    id: 'progress',
    label:
      'מה מיושם בפועל? האם עלו קשיים, ומהם הפתרונות שהוצעו? במה דרוש חיזוק או הקלה, עידוד, תקווה?',
  },
  {
    id: 'next_stage',
    label: 'הנחיות לביצוע לשלב הבא: האם יש שינוי בתוכנית המקורית? מה השינוי ומדוע?',
  },
]

/** The questions of the coach's documentation form, by the purpose of the meeting. */
export const guidingQuestions: Record<AppointmentPurpose, GuidingQuestion[]> = {
  // Has its own intake form.
  intake: [],
  first_call: [
    { id: 'feeling', label: 'מה ההרגשה בעקבות המפגש הראשון, ומהן הציפיות?' },
    { id: 'first_tasks', label: 'האם המשימות שניתנו בתשאול בוצעו? אם לא, מדוע?' },
  ],
  guidance: [
    { id: 'change_since_intake', label: 'האם חל שינוי במצב מזמן התשאול ועד היום?' },
    {
      id: 'objections',
      label: 'האם עלו התנגדויות או חששות שהובילו לשינויים בתוכנית ההבראה שנכתבה מראש?',
    },
    { id: 'explained', label: 'אילו תכנים הוסברו בפועל במפגש, המאירים את המצב הבריאותי?' },
    { id: 'guidelines', label: 'מהן ההנחיות שניתנו בפועל?' },
  ],
  stage_two: stageQuestions,
  stage_three: stageQuestions,
  summary: [
    { id: 'medical_change', label: 'האם חל שינוי במצב הרפואי מאז השיחה הקודמת?' },
    { id: 'current_stage', label: 'מהו השלב בתהליך ההבראה בתום 40 יום? מה מיושם?' },
    { id: 'principles', label: 'על אילו עקרונות מומלץ לשמור כדי להישאר בקו הבריאות?' },
    { id: 'further_change', label: 'האם יש שינוי משמעותי נוסף שחשוב לעבור?' },
    {
      id: 'coach_experience',
      label: 'משוב אישי: הלבטים, ההתמודדויות, הקשיים והפתרונות שלך במהלך הייעוץ',
    },
    { id: 'coach_lessons', label: 'לעתיד לבוא: האם היה נכון לפעול אחרת? מה לשנות?' },
  ],
  short_call: [{ id: 'main_topic', label: 'מה הנושא העיקרי בשיחה? שאלות, הנחיות, אתגרים' }],
  other: [],
}
