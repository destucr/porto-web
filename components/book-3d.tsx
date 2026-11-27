import type { CSSProperties } from "react"
import type { Book } from "@/lib/content"

// Size and colours a book is drawn from, as CSS variables: height from the
// printed height, thickness from the page count, so the shelf looks like the
// real books standing together.
export function bookVars(book: Book) {
  return {
    "--book-ratio": book.coverRatio,
    "--book-scale": book.heightIn / 9.6,
    "--book-depth": Math.min(1, book.pages / 1100),
    "--spine-bg": book.spine.background,
    "--spine-ink": book.spine.ink,
    "--spine-highlight": book.spine.highlightInk ?? book.spine.ink,
  } as CSSProperties
}

function SpineTitle({ book }: { book: Book }) {
  const { title, highlight } = book.spine
  if (!highlight) return <>{title}</>
  const [before, after] = title.split(highlight)
  return (
    <>
      {before}
      <span className="book-spine-highlight">{highlight}</span>
      {after}
    </>
  )
}

// A book as a real object: cover, spine and page block, set in 3D.
export function Book3D({ book }: { book: Book }) {
  const { upper, serif } = book.spine
  return (
    <span className="book" aria-hidden="true">
      <span className="book-body">
        <span className="book-cover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={book.coverImage} alt="" loading="lazy" decoding="async" draggable={false} />
        </span>
        <span className={`book-spine${upper ? " is-upper" : ""}${serif ? " is-serif" : ""}`}>
          <span className="book-spine-title">
            <SpineTitle book={book} />
          </span>
          <span className="book-spine-author">{book.spine.author}</span>
        </span>
        <span className="book-pages" />
        <span className="book-back" />
      </span>
    </span>
  )
}
