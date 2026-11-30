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
    return <p>Noch keine Einträge. Schreib deinen ersten!</p>
  }

  // toSorted() returns a sorted copy. sort() would reorder the array we were
  // given, and props belong to the parent.
  const sortedEntries = entries.toSorted(byDateNewestFirst)

  return (
    <ul>
      {sortedEntries.map((entry) => (
        <li key={entry.id}>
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
