import type { FormDefinition } from '../types'
import { check, date, long } from './fields'

export const bloodTestsForm: FormDefinition = {
  key: 'blood_tests',
  title: 'בדיקות דם',
  description: 'מסמנים כל בדיקה שבוצעה. את התוצאות כותבים בטופס התשאול.',
  sections: [
    { id: 'general', title: 'פרטי הבדיקות', fields: [date('tests_date', 'תאריך הבדיקות')] },
    {
      id: 'blood_count',
      title: 'ספירת דם ודלקת',
      fields: [
        check('cbc', 'CBC', 'ספירת דם מלאה (כולל כדוריות דם אדומות, לבנות, המוגלובין, טסיות)'),
        check('esr_crp', 'ESR / CRP', 'מדדי דלקת. אם יש כאבים או דלקות'),
      ],
    },
    {
      id: 'sugar',
      title: 'סוכר',
      fields: [
        check('glucose', 'Glucose', 'גלוקוז. יש לבצע בצום'),
        check('hba1c', 'HbA1C', 'המוגלובין מסוכרר'),
      ],
    },
    {
      id: 'iron_vitamins',
      title: 'ברזל וויטמינים',
      fields: [
        check('iron', 'Iron, Ferritin, Transferrin, % Saturation', 'מצב מאגרי ברזל'),
        check('vitamin_b12', 'Vitamin B12', 'ויטמין B12'),
        check('vitamin_d', 'Vitamin D', 'ויטמין D'),
      ],
    },
    {
      id: 'thyroid',
      title: 'בלוטת התריס',
      fields: [
        check('thyroid', 'TSH, FT4, FT3', 'תפקודי בלוטת התריס'),
        check(
          'thyroid_antibodies',
          'Thyroid antibodies (TPO, TG)',
          'נוגדנים לבלוטת התריס, לזיהוי השימוטו / גרייבס',
        ),
      ],
    },
    {
      id: 'kidneys',
      title: 'כליות ואלקטרוליטים',
      fields: [
        check('kidneys', 'Urea, Creatinine, eGFR', 'תפקודי כליות'),
        check('electrolytes', 'Sodium, Potassium, Calcium, Magnesium, Phosphorus', 'אלקטרוליטים'),
      ],
    },
    {
      id: 'liver',
      title: 'כבד וחלבונים',
      fields: [
        check('liver', 'AST (GOT), ALT (GPT), GGT, ALP, Bilirubin', 'תפקודי כבד'),
        check('proteins', 'Albumin, Total Protein', 'רמות חלבון כלליות ומצב תזונתי'),
      ],
    },
    {
      id: 'lipids',
      title: 'שומנים',
      fields: [check('lipids', 'Cholesterol total, HDL, LDL, Triglycerides', 'פרופיל שומנים')],
    },
    {
      id: 'hormones',
      title: 'הורמונים',
      fields: [check('hormones', 'פרופיל הורמונלי', 'רק אם נדרש, במועד שנקבע עם הרופא')],
    },
    { id: 'notes', title: 'הערות', fields: [long('notes', 'הערות לבדיקות')] },
  ],
}
