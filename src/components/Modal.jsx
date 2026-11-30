import { useEffect, useId } from 'react'

// The shared modal shell: dark backdrop, parchment panel, title and × button.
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm motion-safe:animate-fade-in"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`scroll w-full motion-safe:animate-unfurl ${wide ? 'max-w-2xl' : 'max-w-md'}`}
      >
        {/* The paper is the part that scrolls, so the rods stay in place
            instead of being clipped or scrolling away with the text. */}
        <div className="scroll-paper max-h-[calc(90vh-2rem)] overflow-y-auto px-7 sm:px-9">
        <div className="mb-2 flex items-start justify-between gap-4">
          <h2 id={titleId} className="font-heading text-2xl font-bold text-ink">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Schließen"
            className="cursor-pointer rounded-full px-2 text-3xl leading-none text-ink-light transition hover:bg-parchment-dark/50 hover:text-seal focus-visible:outline-2 focus-visible:outline-gold"
          >
            ×
          </button>
        </div>
        <div className="ornament mb-5" />

        {children}
        </div>
      </div>
    </div>
  )
}
