// App.jsx — the top of your component tree, and yours to write.
//
// The markers below name requirements from README.md. They are here so the
// brief, your Issues, the agent and this file all use the same words for the
// same thing — nothing reads them, and you can move or delete them once the
// code they name exists.
//
// What lives here is your decision. The suggested tree in the README puts the
// entries, the selected entry and the modal flags in this file; that is one
// answer, not the answer.

// FR006 — Add Entry button.
// Something on the page opens the entry-creation modal, and whether that modal
// is open is held in state rather than in the DOM.
import { useState } from 'react'

// FR012 — Load entries on startup.
// When the app first mounts, the entries already in localStorage are read and
// rendered. A refresh should show the same diary, not an empty one.
import EntryList from './components/EntryList.jsx'
import AddEntryModal from './components/AddEntryModal.jsx'

// Temporary sample data until entries come from state and localStorage.
// Deliberately out of order, so you can see the list sort them.
const sampleEntries = [
  {
    id: 'sample-1',
    title: 'Erster Tag',
    date: '2026-11-28',
    pictureUrl: 'https://picsum.photos/seed/one/400/300',
    content: 'Heute habe ich mit meinem Tagebuch angefangen.',
  },
  {
    id: 'sample-3',
    title: 'Dritter Tag',
    date: '2026-11-30',
    pictureUrl: 'https://picsum.photos/seed/three/400/300',
    content: 'Die Liste sortiert jetzt die neuesten Einträge nach oben.',
  },
  {
    id: 'sample-2',
    title: 'Zweiter Tag',
    date: '2026-11-29',
    pictureUrl: 'https://picsum.photos/seed/two/400/300',
    content: 'Meine erste Komponente mit Props ist fertig.',
  },
]

export default function App() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [entries, setEntries] = useState(sampleEntries)

  function handleAddEntry(newEntry) {
    // A new array instead of push(): React only re-renders when state is
    // replaced, not when the existing array is changed in place.
    setEntries((currentEntries) => [...currentEntries, newEntry])
    setIsAddModalOpen(false)
  }

  return (
    <main>
      <h1>Personal Diary</h1>
      <button onClick={() => setIsAddModalOpen(true)}>Add Entry</button>
      {isAddModalOpen && (
        <AddEntryModal
          onAdd={handleAddEntry}
          onClose={() => setIsAddModalOpen(false)}
          takenDates={entries.map((entry) => entry.date)}
        />
      )}
      <EntryList
        entries={entries}
        onSelect={(entry) => console.log('Ausgewählt:', entry.title)}
      />
    </main>
  )
}
