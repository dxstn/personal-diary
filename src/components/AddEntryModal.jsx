import EntryForm from './EntryForm.jsx'

// The modal chrome: a dark backdrop and a white panel. What goes inside is the
// form; whether the modal is shown at all is decided by App's state.
export default function AddEntryModal({ onAdd, onClose, takenDates }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-entry-title"
        className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="add-entry-title" className="text-xl font-semibold">
            Neuer Eintrag
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Schließen"
            className="rounded px-2 text-2xl leading-none text-gray-500 hover:bg-gray-100"
          >
            ×
          </button>
        </div>

        <EntryForm onAdd={onAdd} takenDates={takenDates} />
      </div>
    </div>
  )
}
