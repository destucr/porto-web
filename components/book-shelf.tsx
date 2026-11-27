"use client"

import { useEffect, useRef, useState } from "react"
import type { Book } from "@/lib/content"
import { Book3D, bookVars } from "@/components/book-3d"

// A library shelf. Books stand spine out; pointing at one lifts it a little.
// Picking one pulls it half out of its own slot, towards you, tilted so the
// cover shows, the way you'd take a look at a book in a library; the books
// beside it ease aside to make room, so nothing is covered. Its title and a
// link appear under the shelf. Pick it again, pick another, press Escape or
// click elsewhere to slide it back, at the same pace it came out.
const slug = (b: Book) => b.shortTitle.toLowerCase().replace(/\W+/g, "-")
const RETURN_MS = 850
const DEG_PER_PX = 0.6 // how far a drag turns the book // keep in step with .book-body and .shelf-row > li in globals.css
export function BookShelf({ books }: { books: Book[] }) {
  const [open, setOpenState] = useState<number | null>(null)
  // the book sliding back in: it keeps its place in front and skips the hover
  // lift until it is home, so the return is one smooth move
  const [returning, setReturning] = useState<number | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const shelf = useRef<HTMLDivElement>(null)

  // hold and drag the pulled-out book to turn it; let go and it settles back
  // to face you. A drag that moves is not a click.
  const [spin, setSpin] = useState(0)
  const [dragging, setDragging] = useState(false)
  const drag = useRef<{ x: number; start: number; moved: boolean } | null>(null)
  const settle = () => {
    // come back the short way round
    setSpin((s) => (((s % 360) + 540) % 360) - 180)
    requestAnimationFrame(() => requestAnimationFrame(() => setSpin(0)))
  }
  const setOpen = (next: number | null) => {
    if (open !== null && open !== next) {
      setReturning(open)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setReturning(null), RETURN_MS)
    }
    setOpenState(next)
    setSpin(0)
  }
  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null)
    const onDown = (e: PointerEvent) => {
      if (!shelf.current?.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onDown)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onDown)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const book = open === null ? null : books[open]

  return (
    <div ref={shelf} className="shelf shelf-wall">
      <ul className="shelf-row">
        {books.map((b, i) => (
          <li
            key={b.title}
            style={bookVars(b)}
            data-open={i === open ? "" : undefined}
            data-returning={i === returning ? "" : undefined}
            data-dragging={i === open && dragging ? "" : undefined}
          >
            <button
              type="button"
              className="shelf-book"
              aria-expanded={i === open}
              aria-label={`${b.title} by ${b.author}`}
              data-goatcounter-click={i === open ? undefined : `book-open-${slug(b)}`}
              style={i === open ? ({ "--spin": `${spin}deg` } as React.CSSProperties) : undefined}
              onPointerDown={(e) => {
                if (i !== open) return
                drag.current = { x: e.clientX, start: spin, moved: false }
                e.currentTarget.setPointerCapture(e.pointerId)
              }}
              onPointerMove={(e) => {
                const d = drag.current
                if (!d || i !== open) return
                const dx = e.clientX - d.x
                if (!d.moved && Math.abs(dx) < 4) return
                if (!d.moved) setDragging(true)
                d.moved = true
                setSpin(d.start + dx * DEG_PER_PX)
              }}
              onPointerUp={() => {
                if (!drag.current) return
                const moved = drag.current.moved
                drag.current = moved ? { ...drag.current } : null
                if (moved) {
                  setDragging(false)
                  settle()
                }
              }}
              onPointerCancel={() => {
                drag.current = null
                setDragging(false)
                settle()
              }}
              onKeyDown={(e) => {
                if (i !== open || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return
                e.preventDefault()
                setSpin((s) => s + (e.key === "ArrowRight" ? 45 : -45))
              }}
              onClick={() => {
                // the click that ends a drag does not close the book
                if (drag.current?.moved) {
                  drag.current = null
                  return
                }
                drag.current = null
                setOpen(i === open ? null : i)
              }}
            >
              <Book3D book={b} />
            </button>
          </li>
        ))}
      </ul>
      <div className="shelf-caption" aria-live="polite">
        {book && (
          <>
            <p className="text-[1rem] leading-snug text-foreground">{book.shortTitle}</p>
            <p className="meta mt-1">
              {book.author}
              {book.amazonUrl && (
                <>
                  {"  ·  "}
                  <a
                    href={book.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-goatcounter-click={`book-find-${slug(book)}`}
                    className="essay-link"
                  >
                    Find it ↗
                  </a>
                </>
              )}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
