// EntryList.jsx — the homepage list of entries.
//
// FR011 — Homepage list.
// The entries, rendered newest first.

import EntryCard from './EntryCard.jsx'

// Dates are stored as "YYYY-MM-DD" strings (what <input type="date"> gives),
// so comparing them as text puts them in calendar order. b before a = newest first.
function byDateNewestFirst(a, b) {
  return b.date.localeCompare(a.date)
}

export default function EntryList({ entries, onSelect }) {
  if (entries.length === 0) {
    return (
      <div className="mx-auto mt-16 max-w-md text-center">
        <p className="font-heading text-xl text-ink-light">Noch keine Einträge.</p>
        <p className="mt-2 italic text-ink-light">Schreib deinen ersten!</p>
      </div>
    )
  }

  // toSorted() returns a sorted copy. sort() would reorder the array we were
  // given, and props belong to the parent.
  const sortedEntries = entries.toSorted(byDateNewestFirst)

  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {sortedEntries.map((entry) => (
        <li key={entry.id} className="px-2">
          <EntryCard
            title={entry.title}
            date={entry.date}
            pictureUrl={entry.pictureUrl}
            onSelect={() => onSelect(entry)}
          />
        </li>
      ))}
    </ul>
  )
}
