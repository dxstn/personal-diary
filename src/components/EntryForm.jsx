import { useEffect, useState } from 'react'
import { loadDraft, saveDraft, clearDraft } from '../storage.js'

// Today's date as "YYYY-MM-DD" in the user's local time zone, the format
// <input type="date"> reads and writes. toISOString() would use UTC instead,
// which in Germany gives yesterday's date between midnight and 1 or 2 a.m.
function getToday() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export default function EntryForm({ onAdd, takenDates }) {
  // The draft is read once, when the form first appears. Passing a function to
  // useState (instead of its result) means React only calls it on that first
  // render, not on every keystroke.
  const [draft] = useState(() => loadDraft())

  const [title, setTitle] = useState(draft?.title ?? '')
  const [date, setDate] = useState(draft?.date ?? getToday())
  const [pictureUrl, setPictureUrl] = useState(draft?.pictureUrl ?? '')
  const [content, setContent] = useState(draft?.content ?? '')
  const [errorMessage, setErrorMessage] = useState('')

  // Worked out from date and takenDates on every render, not kept in its own
  // state: it can never fall out of step with the date field.
  const isDateTaken = takenDates.includes(date)

  // The date is always filled in, so it alone does not make a draft.
  const hasDraft = [title, pictureUrl, content].some((value) => value !== '')

  // Saves the draft after every change to a field, or removes it once the
  // fields are empty again.
  useEffect(() => {
    if (hasDraft) {
      saveDraft({ title, date, pictureUrl, content })
    } else {
      clearDraft()
    }
  }, [hasDraft, title, date, pictureUrl, content])

  function handleDiscard() {
    setTitle('')
    setDate(getToday())
    setPictureUrl('')
    setContent('')
    setErrorMessage('')
    // No clearDraft() needed: the fields are empty now, so the effect removes it.
  }

  function handleSubmit(event) {
    // A form submit reloads the page by default. We handle it in React instead.
    event.preventDefault()

    // The disabled button already prevents this; Enter in a text field still submits.
    if (isDateTaken) {
      return
    }

    // trim() removes spaces at both ends, so a field with only spaces counts as empty.
    const fields = [title, date, pictureUrl, content]
    const allFilled = fields.every((value) => value.trim() !== '')

    if (!allFilled) {
      setErrorMessage('Bitte fülle alle Felder aus.')
      return
    }

    setErrorMessage('')
    // Here clearDraft() is needed: App closes the modal after onAdd, so the form
    // disappears and its effect never runs again.
    clearDraft()
    onAdd({
      id: crypto.randomUUID(),
      title: title.trim(),
      date,
      pictureUrl: pictureUrl.trim(),
      content: content.trim(),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1">
        <span className="font-heading text-sm font-bold tracking-wide text-ink">Titel</span>
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="rounded-sm border border-parchment-dark bg-parchment-light/80 px-3 py-2 text-ink shadow-inner transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="font-heading text-sm font-bold tracking-wide text-ink">Datum</span>
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          aria-invalid={isDateTaken}
          aria-describedby={isDateTaken ? 'date-taken-message' : undefined}
          className={`rounded-sm border bg-parchment-light/80 px-3 py-2 text-ink shadow-inner transition focus:outline-none focus:ring-2 focus:ring-gold/40 ${isDateTaken ? 'border-seal' : 'border-parchment-dark focus:border-gold'}`}
        />
      </label>
      {isDateTaken && (
        <p id="date-taken-message" role="alert" className="-mt-3 text-sm font-medium text-seal">
          Für diesen Tag gibt es schon einen Eintrag. Wähle ein anderes Datum.
        </p>
      )}

      <label className="flex flex-col gap-1">
        <span className="font-heading text-sm font-bold tracking-wide text-ink">Bild-URL</span>
        <input
          type="url"
          value={pictureUrl}
          onChange={(event) => setPictureUrl(event.target.value)}
          placeholder="https://…"
          className="rounded-sm border border-parchment-dark bg-parchment-light/80 px-3 py-2 text-ink shadow-inner transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="font-heading text-sm font-bold tracking-wide text-ink">Inhalt</span>
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={5}
          className="rounded-sm border border-parchment-dark bg-parchment-light/80 px-3 py-2 text-ink shadow-inner transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
        />
      </label>

      {errorMessage && (
        <p role="alert" className="text-sm font-medium text-seal">
          {errorMessage}
        </p>
      )}

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {hasDraft && (
          // type="button": inside a form, a plain <button> would submit it.
          <button
            type="button"
            onClick={handleDiscard}
            className="cursor-pointer rounded-full border border-ink-light px-4 py-2 font-heading text-sm font-bold text-ink-light transition hover:bg-parchment-dark/50 focus-visible:outline-2 focus-visible:outline-gold"
          >
            Entwurf verwerfen
          </button>
        )}
        <button
          type="submit"
          disabled={isDateTaken}
          className="cursor-pointer rounded-full border-2 border-gold bg-seal px-6 py-2 font-heading font-bold tracking-wide text-parchment-light shadow-md transition hover:bg-seal-dark active:scale-95 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100"
        >
          Speichern
        </button>
      </div>
    </form>
  )
}
