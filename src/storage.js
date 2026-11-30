// storage.js — reading and writing the diary in localStorage.
//
// localStorage only stores text, so the entries array is turned into a JSON
// string on the way in and parsed back into an array on the way out.

const STORAGE_KEY = 'personal-diary-entries'

export function loadEntries() {
  const stored = localStorage.getItem(STORAGE_KEY)

  // Nothing saved yet: first visit, or browser data was cleared.
  if (stored === null) {
    return []
  }

  // The stored text could be broken (edited by hand in DevTools, for example).
  // A broken diary should start empty rather than crash the whole app.
  try {
    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
}

// The unfinished form, kept under its own key so it never mixes with the entries.
const DRAFT_KEY = 'personal-diary-draft'

// Returns the saved draft object, or null when there is none (or it is broken).
export function loadDraft() {
  const stored = localStorage.getItem(DRAFT_KEY)

  if (stored === null) {
    return null
  }

  try {
    const parsed = JSON.parse(stored)
    return parsed !== null && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}

export function saveDraft(draft) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
}

export function clearDraft() {
  localStorage.removeItem(DRAFT_KEY)
}
