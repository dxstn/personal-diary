import { useState } from 'react'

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

export default function EntryForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState(getToday())
  const [pictureUrl, setPictureUrl] = useState('')
  const [content, setContent] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  function handleSubmit(event) {
    // A form submit reloads the page by default. We handle it in React instead.
    event.preventDefault()

    // trim() removes spaces at both ends, so a field with only spaces counts as empty.
    const fields = [title, date, pictureUrl, content]
    const allFilled = fields.every((value) => value.trim() !== '')

    if (!allFilled) {
      setErrorMessage('Bitte fülle alle Felder aus.')
      return
    }

    setErrorMessage('')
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
        <span className="text-sm font-medium">Titel</span>
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="rounded border border-gray-300 px-3 py-2"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Datum</span>
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className="rounded border border-gray-300 px-3 py-2"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Bild-URL</span>
        <input
          type="url"
          value={pictureUrl}
          onChange={(event) => setPictureUrl(event.target.value)}
          placeholder="https://…"
          className="rounded border border-gray-300 px-3 py-2"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Inhalt</span>
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={5}
          className="rounded border border-gray-300 px-3 py-2"
        />
      </label>

      {errorMessage && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        className="rounded bg-gray-900 px-4 py-2 font-medium text-white hover:bg-gray-700"
      >
        Speichern
      </button>
    </form>
  )
}
