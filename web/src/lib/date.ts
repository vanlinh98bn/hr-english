/** Local calendar day as yyyy-mm-dd. */
export function toDayKey(date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function addDays(dayKey: string, days: number): string {
  const date = new Date(`${dayKey}T00:00:00`)
  date.setDate(date.getDate() + days)
  return toDayKey(date)
}

/** The seven day keys (Monday to Sunday) of the week containing `dayKey`. */
export function weekDays(dayKey = toDayKey()): string[] {
  const weekday = (new Date(`${dayKey}T00:00:00`).getDay() + 6) % 7
  const monday = addDays(dayKey, -weekday)
  return Array.from({ length: 7 }, (_, index) => addDays(monday, index))
}

export function studyStreak(activity: Record<string, number>, today = toDayKey()): number {
  let day = activity[today] ? today : addDays(today, -1)
  let streak = 0
  while (activity[day]) {
    streak += 1
    day = addDays(day, -1)
  }
  return streak
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
}

export function formatSeconds(total: number): string {
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}
