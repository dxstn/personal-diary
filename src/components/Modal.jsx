import { useEffect, useId } from 'react'

// The shared modal shell: dark backdrop, white panel, title and × button.
// It closes three ways: the × button, a click on the backdrop, or Escape.
// What goes inside is passed as children.
export default function Modal({ title, onClose, wide = false, children }) {
  // A unique id that links the dialog to its heading for screen readers,
  // even if two modals were ever on the page at once.
  const titleId = useId()

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    // Cleanup: runs when the modal closes. Without it, every modal ever opened
    // would leave a listener behind on the document.
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  function handleBackdropClick(event) {
    // Clicks inside the panel bubble up to the backdrop too. Only close when the
    // click landed on the backdrop itself.
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 flex items-center justify-center bg-black/50 p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`max-h-[90vh] w-full overflow-y-auto rounded-lg bg-white p-6 shadow-xl ${wide ? 'max-w-2xl' : 'max-w-md'}`}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-xl font-semibold">
            {title}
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

        {children}
      </div>
    </div>
  )
}
