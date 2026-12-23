/** Formats a date as YYYY-MM-DD in the local time zone, like <input type="date">. */
export function toDateInputValue(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function parseDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function isIsoDate(text: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(text) && toDateInputValue(parseDate(text)) === text
}

export function addDays(isoDate: string, days: number): string {
  const date = parseDate(isoDate)
  date.setDate(date.getDate() + days)
  return toDateInputValue(date)
}

/** The Sunday of the same week. */
export function startOfWeek(isoDate: string): string {
  return addDays(isoDate, -parseDate(isoDate).getDay())
}

/** '2026-12-23' -> 'יום רביעי' */
export function formatWeekday(isoDate: string): string {
  return new Intl.DateTimeFormat('he', { weekday: 'long' }).format(parseDate(isoDate))
}

/** '2026-12-08' -> '08.12.2026' */
export function formatDate(isoDate: string): string {
  return isoDate.split('-').reverse().join('.')
}

/** '2026-12-23' -> the Hebrew date, e.g. '13 בטבת 5787' */
export function formatHebrewDate(isoDate: string): string {
  return new Intl.DateTimeFormat('he-u-ca-hebrew', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parseDate(isoDate))
}

export function getAge(birthDate: string, today = new Date()): number {
  const [year, month, day] = birthDate.split('-').map(Number)
  const hadBirthday =
    today.getMonth() + 1 > month || (today.getMonth() + 1 === month && today.getDate() >= day)
  return today.getFullYear() - year - (hadBirthday ? 0 : 1)
}
