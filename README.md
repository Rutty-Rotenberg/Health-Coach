# פשוט לחיות טבעי

מערכת Web לניהול תהליך ליווי אישי בתחום הבריאות ואורח החיים.

## הפעלה

1. התקנת החבילות: `npm install`
2. העתקת `.env.example` לקובץ חדש בשם `.env.local`, ומילוי הערכים מפרויקט Supabase
3. הרצת הקבצים שבתיקייה `supabase/migrations` לפי הסדר, ב-SQL Editor של Supabase
4. הפעלה במצב פיתוח: `npm run dev`

## פקודות

| פקודה | מה היא עושה |
| --- | --- |
| `npm run dev` | מפעילה את האתר במחשב, עם רענון אוטומטי |
| `npm run typecheck` | בודקת שגיאות TypeScript |
| `npm run build` | בודקת ובונה גרסה להעלאה לשרת |
| `npm run preview` | מציגה את הגרסה שנבנתה |

## מבנה

- `src/router.tsx` – חיבור בין כתובות לעמודים
- `src/features` – הלוגיקה של כל תחום (למשל `auth` להתחברות והרשאות)
- `src/lib` – כתובות האתר והחיבור ל-Supabase
- `src/components` – רכיבים משותפים (`ui`, `common`, `layout`)
- `src/pages` – עמודים
- `src/styles/index.css` – צבעים, גופנים ועיצוב בסיסי
- `supabase/migrations` – מבנה בסיס הנתונים וכללי ההרשאות
- `design` – קובצי העיצוב מ-Stitch, לעיון בלבד

## אבטחה

אין להכניס לקוד או ל-git סיסמאות או מפתח `service_role` / secret של Supabase.
