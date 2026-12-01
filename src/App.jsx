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

// FR012 — Load entries on startup.
// When the app first mounts, the entries already in localStorage are read and
// rendered. A refresh should show the same diary, not an empty one.
import EntryList from './components/EntryList.jsx'
import AddEntryModal from './components/AddEntryModal.jsx'
import ViewEntryModal from './components/ViewEntryModal.jsx'
import { useEffect, useState } from 'react'
import { loadEntries, saveEntries } from './storage.js'

export default function App() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [entries, setEntries] = useState([])
  const [hasLoaded, setHasLoaded] = useState(false)
  // The entry shown in the detail modal, or null when it is closed.
  const [selectedEntry, setSelectedEntry] = useState(null)

  useEffect(() => {
    setEntries(loadEntries())
    setHasLoaded(true)
  }, [])

  useEffect(() => {
    if (!hasLoaded) {
      return
    }

    saveEntries(entries)
    
  }, [entries, hasLoaded])

  function handleAddEntry(newEntry) {
    // A new array instead of push(): React only re-renders when state is
    // replaced, not when the existing array is changed in place.
    setEntries((currentEntries) => [...currentEntries, newEntry])
    setIsAddModalOpen(false)
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-8">
      <header className="mb-12 flex flex-col items-center gap-6 text-center">
        <h1 className="font-display text-4xl text-ink drop-shadow-sm sm:text-5xl">
          Personal Diary
        </h1>
        <div className="ornament w-64" />
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="cursor-pointer rounded-full border-2 border-gold bg-seal px-6 py-2.5 font-heading font-bold tracking-wide text-parchment-light shadow-md transition hover:bg-seal-dark hover:shadow-lg focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold active:scale-95"
        >
          Add Entry
        </button>
      </header>
      {isAddModalOpen && (
        <AddEntryModal
          onAdd={handleAddEntry}
          onClose={() => setIsAddModalOpen(false)}
          takenDates={entries.map((entry) => entry.date)}
        />
      )}
      <EntryList entries={entries} onSelect={setSelectedEntry} />
      {selectedEntry && (
        <ViewEntryModal
          entry={selectedEntry}
          onClose={() => setSelectedEntry(null)}
        />
      )}
    </main>
  )
}
