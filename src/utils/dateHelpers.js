// Utilities for date handling (YYYY-MM-DD) using local time to avoid TZ issues
export function formatDateToYMD(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function getTodayYMD() {
  return formatDateToYMD(new Date())
}

// Parse a YYYY-MM-DD string to a Date at local midnight
export function parseYMDToDate(ymd) {
  const [y, m, d] = ymd.split('-').map(Number)
  return new Date(y, m - 1, d)
}

// Friendly label for dates: Today, Yesterday, or formatted short
export function friendlyDateLabel(ymd) {
  const today = getTodayYMD()
  if (ymd === today) return 'Today'
  const yesterday = formatDateToYMD(new Date(Date.now() - 24 * 60 * 60 * 1000))
  if (ymd === yesterday) return 'Yesterday'
  const d = parseYMDToDate(ymd)
  return d.toLocaleDateString()
}
