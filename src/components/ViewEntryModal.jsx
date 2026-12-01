import Modal from './Modal.jsx'
import { formatDate } from '../formatDate.js'

// The full entry: title (as the modal heading), date, image and content.
export default function ViewEntryModal({ entry, onClose }) {
  return (
    <Modal title={entry.title} onClose={onClose} wide>
      <p className="mb-4 italic text-ink-light">
        <time dateTime={entry.date}>{formatDate(entry.date)}</time>
      </p>

      <img
        src={entry.pictureUrl}
        alt=""
        className="mb-6 w-full rounded-sm border border-parchment-dark object-cover sepia-[.2]"
      />

      {/* whitespace-pre-line keeps the line breaks typed into the textarea.
          first-letter: draws an illuminated initial, like a medieval manuscript. */}
      <p className="whitespace-pre-line text-lg leading-relaxed first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:leading-none first-letter:text-seal">
        {entry.content}
      </p>
    </Modal>
  )
}
