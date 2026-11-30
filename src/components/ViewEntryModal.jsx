import Modal from './Modal.jsx'
import { formatDate } from '../formatDate.js'

// The full entry: title (as the modal heading), date, image and content.
export default function ViewEntryModal({ entry, onClose }) {
  return (
    <Modal title={entry.title} onClose={onClose} wide>
      <p className="mb-4 text-sm text-gray-500">
        <time dateTime={entry.date}>{formatDate(entry.date)}</time>
      </p>

      <img
        src={entry.pictureUrl}
        alt=""
        className="mb-4 w-full rounded object-cover"
      />

      {/* whitespace-pre-line keeps the line breaks typed into the textarea. */}
      <p className="whitespace-pre-line leading-relaxed">{entry.content}</p>
    </Modal>
  )
}
