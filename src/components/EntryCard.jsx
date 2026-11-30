// EntryCard.jsx — one entry, as it appears on the homepage. Yours to write.
//
// The marker below names a requirement from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads it.

// FR013 — Card layout.
// A single diary entry rendered as a card: its preview image, its date and its
// title. Clicking it is what opens the detail modal (FR014), so this component
// needs some way to say it was clicked.

import { formatDate } from '../formatDate.js'

export default function EntryCard({ title, date, pictureUrl, onSelect }) {

    return (
        <article className="h-full">
            <button
                onClick={onSelect}
                className="scroll group block h-full w-full cursor-pointer text-center transition duration-300 focus-visible:outline-3 focus-visible:outline-offset-8 focus-visible:outline-gold motion-safe:hover:-translate-y-1 motion-safe:hover:-rotate-1"
            >
                <span className="scroll-paper flex h-full flex-col items-center px-6">
                    <h2 className="font-heading text-lg font-bold leading-snug text-ink group-hover:text-seal transition-colors">
                        {title}
                    </h2>
                    <p className="mt-1 text-sm italic text-ink-light">{formatDate(date)}</p>
                    <span className="ornament my-3 block w-2/3" />
                    <img
                        src={pictureUrl}
                        alt=""
                        className="aspect-4/3 w-full rounded-sm border border-parchment-dark object-cover sepia-[.35] transition duration-500 group-hover:sepia-0"
                    />
                </span>
            </button>
        </article>
    )
}
