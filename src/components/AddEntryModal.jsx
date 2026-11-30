import Modal from './Modal.jsx'
import EntryForm from './EntryForm.jsx'

// The entry-creation modal: the shared Modal shell with the form inside.
// Whether it is shown at all is decided by App's state.
export default function AddEntryModal({ onAdd, onClose, takenDates }) {
  return (
    <Modal title="Neuer Eintrag" onClose={onClose}>
      <EntryForm onAdd={onAdd} takenDates={takenDates} />
    </Modal>
  )
}
