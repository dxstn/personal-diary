// Turns a stored "YYYY-MM-DD" date into a readable British English one: "30 November 2026".
//
// new Date("2026-11-30") would read the string as midnight UTC, which west of
// Greenwich is still the previous day. Building the date from its parts keeps
// it in local time, so the day shown is the day that was picked.
export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number)
  const date = new Date(year, month - 1, day)

  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
