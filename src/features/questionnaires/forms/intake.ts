import type { FormDefinition } from '../types'
import { date, long, text } from './fields'

const complaintHint =
  'מתי התחיל? באיזה גיל? מה קרה בחיים ובתקופה שלפני שהתחילה הבעיה? מה מחמיר אותה ומה מקל? איך היא משפיעה על החיים? מהי דרך ההתמודדות?'

export const intakeForm: FormDefinition = {
  key: 'intake',
  title: 'תשאול',
  description: 'למילוי בפגישה הפרונטלית הראשונה. אם אין מידע או שהתשובה לא ידועה, כדאי לציין זאת.',
  sections: [
    {
      id: 'personal',
      title: 'פרטים אישיים',
      fields: [
        date('intake_date', 'תאריך התשאול'),
        text('occupation', 'מקצוע'),
        text('weight', 'משקל'),
        text('height', 'גובה'),
        text('marital_status', 'מצב משפחתי'),
        text('children_count', 'מספר ילדים'),
        text('children_ages', 'גיל הילדים'),
      ],
    },
    {
      id: 'main_complaint',
      title: 'תלונה עיקרית (כולל אבחנה מערבית)',
      fields: [long('main_complaint', 'פירוט התלונה העיקרית', complaintHint)],
    },
    {
      id: 'secondary_complaint',
      title: 'תלונה משנית',
      description: 'תופעות לוואי, סימפטומים, או תופעה שנוצרה כתוצאה מהתלונה העיקרית.',
      fields: [long('secondary_complaint', 'פירוט התלונה המשנית', complaintHint)],
    },
    {
      id: 'medical_history',
      title: 'עבר רפואי',
      fields: [
        long(
          'medical_history',
          'היסטוריה רפואית אישית',
          'אנטיביוטיקה בעבר ובהווה, ניתוחים, אשפוזים, מחלות משמעותיות, חומרי הרדמה, תאונות. מתי?',
        ),
        long('family_history', 'היסטוריה רפואית משפחתית'),
      ],
    },
    {
      id: 'medications',
      title: 'תרופות, תוספי מזון וטיפולים משלימים',
      fields: [
        long('medications', 'תרופות ותוספים, בהווה ובעבר', 'אילו? באיזה מינון? לכמה זמן?'),
        long('complementary_treatments', 'טיפולים משלימים', 'אילו? במשך כמה זמן? מתי?'),
      ],
    },
    {
      id: 'test_results',
      title: 'תוצאות בדיקות',
      fields: [
        long('abnormal_findings', 'ממצאים חריגים'),
        text('result_blood_count', 'ספירת דם'),
        text('result_sugar', 'סוכר ו-HbA1C'),
        text('result_lipids', 'פרופיל שומנים'),
        text('result_kidneys', 'תפקודי כליות'),
        text('result_liver', 'תפקודי כבד'),
        text('result_folic_acid', 'חומצה פולית'),
        text('result_thyroid', 'תפקודי בלוטת התריס'),
        text('result_immune', 'מערכת חיסון'),
        text('result_hemoglobin', 'המוגלובין'),
        text('result_b12', 'ויטמין B12'),
        text('result_iron', 'ברזל ופריטין'),
        text('result_vitamin_d', 'ויטמין D'),
        text('result_hormones', 'מערכת הורמונלית'),
        text('result_urine', 'שתן כללי'),
        text('result_imaging', 'צילומים'),
        long('result_other', 'בדיקות נוספות'),
      ],
    },
    {
      id: 'appetite',
      title: 'תיאבון וצמא',
      fields: [long('appetite', 'תיאבון'), long('thirst', 'צמא ושתיית מים', 'האם יש תחושת צמא? כמה מים ביום?')],
    },
    {
      id: 'nutrition',
      title: 'תזונה',
      description: 'לדייק בפרטים: הרכב הארוחות, כמויות, זמני ארוחות ומרווחים ביניהן.',
      fields: [
        long('meal_morning', 'בוקר'),
        long('meal_noon', 'צהריים'),
        long('meal_evening', 'ערב'),
        long('snacks', 'נשנושים'),
        long('crisis_hour', 'מתי "שעת המשבר", ומה אוכלים בה?'),
        long('cannot_do_without', 'האם יש משהו ש"אי אפשר בלעדיו"?'),
        long('avoided_foods', 'האם יש משהו שלא אוכלים?'),
        text('juicer_blender', 'האם יש בבית מסחטת מיצים או בלנדר?'),
      ],
    },
    {
      id: 'stimulants',
      title: 'צריכת חומרים מגרים',
      description: 'האם? כמה ביום?',
      fields: [
        text('coffee', 'קפה (חם / קר)'),
        text('tea', 'תה (חם / קר)'),
        text('sugar', 'סוכר, כמה כפיות?'),
        text('soft_drinks', 'משקאות קלים'),
        text('energy_drinks', 'משקאות ממריצים (קולה, אנרגיה וכו׳)'),
        text('salt', 'מלח'),
        text('spices', 'תבלינים'),
        text('hot_spices', 'חריף'),
        text('sweets', 'ממתקים'),
        text('salty_snacks', 'חטיפים'),
        text('drugs', 'סמים'),
        text('alcohol', 'אלכוהול'),
        text('cleaning_products', 'חומרי ניקוי, ובאיזו תדירות'),
        text('screen_time', 'זמן מסך'),
        text('polluted_air', 'אוויר מזוהם'),
        text('smoking', 'עישון: מה? כמה? כמה זמן?'),
        text('cosmetics', 'תכשירי קוסמטיקה (רחצה, משחות, צבע)'),
      ],
    },
    {
      id: 'excretion',
      title: 'יציאות, שתן והזעה',
      fields: [
        long('bowel', 'יציאות', 'האם כל יום? באילו שעות? כמות, איכות, נטייה לשלשולים או לעצירות'),
        long('urine', 'שתן', 'כמות, צבע, ריח, תדירות'),
        long('sweat', 'הזעה', 'כמות, האם יש ריח?'),
      ],
    },
    {
      id: 'sleep',
      title: 'שינה: איכות ומשך',
      fields: [
        long(
          'sleep_quality',
          'הירדמות ואיכות השינה',
          'האם ההירדמות קלה? האם השינה טובה ועמוקה? האם יש יקיצות בלילה, ומאיזו סיבה (דאגות, מתח, רעש, צורך להתפנות)?',
        ),
        long('waking_up', 'הקימה בבוקר', 'בקלות ובחיוניות, או בכבדות?'),
      ],
    },
    {
      id: 'exercise',
      title: 'פעילות גופנית',
      fields: [long('exercise', 'פירוט הפעילות', 'סוג, מספר פעמים בשבוע, משך כל פעילות')],
    },
    {
      id: 'women',
      title: 'לנשים',
      hiddenFor: 'male',
      fields: [long('women_health', 'מידע רפואי רלוונטי נוסף')],
    },
    {
      id: 'body_systems',
      title: 'סקירה כללית לפי מערכות הגוף',
      description: 'יש לפרט במערכת הבעייתית הרלוונטית.',
      fields: [
        long('system_head', 'ראש וצוואר', 'כאבים, עיניים, שיער, אוזניים, אף, גרון'),
        long('system_chest', 'חזה ולב', 'כאבים, דפיקות לב, נשימה, התקררויות בעבר, אסתמה, גרון, אלרגיות'),
        long(
          'system_digestion',
          'עיכול',
          'כאבי בטן, גזים, רגישות למזון, עייפות אחרי האוכל, שינויי משקל, צרבות, בחילות, הקאות',
        ),
        long('system_joints', 'מפרקים ושרירים', 'כאבים, חולשה, קשיים, מתח'),
        long('system_skin', 'עור', 'פריחות, אקזמות, גירוד, יובש, זיעה'),
      ],
    },
    {
      id: 'deeper_questions',
      title: 'שאלות להבנה מעמיקה יותר של מקור הבעיה',
      fields: [
        long('work', 'עבודה', 'אופי, שעות, שביעות רצון, הרגלי עבודה'),
        long('life_habits', 'הרגלי חיים', 'חברה, חיים פרטיים, זוגיות, ילדים, שביעות רצון'),
        long('special_events', 'מאורעות מיוחדים במהלך החיים'),
        long('strengths', 'מהן נקודות החוזקה?'),
        long('joys', 'מה משמח?'),
        long('hardships', 'דברים שהיו קשים בחיים'),
        long('gratitude', 'על אילו דברים יש הודיה?'),
        long('expectations', 'מה המטרה בתהליך? (תיאום ציפיות)'),
      ],
    },
    {
      id: 'first_tasks',
      title: 'משימות ראשוניות',
      fields: [
        long(
          'first_recommendations',
          'אילו המלצות ניתנו?',
          'לדוגמה: זמני אכילה, הפרדת מזונות, הפחתת מגרים, הוספת ירקות',
        ),
      ],
    },
  ],
}
