"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"

// "Read this page with Linely": the text around the link becomes the demo.
// Every visual line of the area marked data-linely-area fades except one, and
// the focus moves down at a reading pace. Click a line or use the arrow keys
// to move it, press Esc or the link again to stop. Nothing is wrapped or
// rewritten; the lines are measured from the rendered text.

type Line = { top: number; bottom: number; left: number; right: number }

function measureLines(area: HTMLElement): Line[] {
  const box = area.getBoundingClientRect()
  const rects: Line[] = []
  const walker = document.createTreeWalker(area, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) =>
      n.textContent && n.textContent.trim() && !(n.parentElement?.closest("[data-linely-skip]"))
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT,
  })
  const range = document.createRange()
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    range.selectNodeContents(n)
    for (const r of Array.from(range.getClientRects())) {
      if (r.width < 1 || r.height < 1) continue
      rects.push({ top: r.top - box.top, bottom: r.bottom - box.top, left: r.left - box.left, right: r.right - box.left })
    }
  }
  // App icons sit in the text as images, so they belong to their line too.
  for (const img of Array.from(area.querySelectorAll("img"))) {
    if (img.closest("[data-linely-skip]")) continue
    const r = img.getBoundingClientRect()
    if (r.width < 1 || r.height < 1 || r.height > 40) continue
    rects.push({ top: r.top - box.top, bottom: r.bottom - box.top, left: r.left - box.left, right: r.right - box.left })
  }
  rects.sort((a, b) => a.top - b.top || a.left - b.left)
  const lines: Line[] = []
  for (const r of rects) {
    const last = lines[lines.length - 1]
    const mid = (r.top + r.bottom) / 2
    if (last && mid > last.top && mid < last.bottom) {
      last.left = Math.min(last.left, r.left)
      last.right = Math.max(last.right, r.right)
      last.top = Math.min(last.top, r.top)
      last.bottom = Math.max(last.bottom, r.bottom)
    } else {
      lines.push({ ...r })
    }
  }
  return lines
}

export function TryLinely({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(false)
  const [paused, setPaused] = useState(false)
  const [i, setI] = useState(0)
  const [lines, setLines] = useState<Line[]>([])
  const area = useRef<HTMLElement | null>(null)
  const veil = useRef<HTMLDivElement | null>(null)
  const lens = useRef<HTMLDivElement | null>(null)

  const [leaving, setLeaving] = useState(false)
  const placed = useRef(false)
  // Fade the veil, lens and bar out first, then end the mode.
  const stop = useCallback(() => {
    if (!area.current?.classList.contains("linely-ready")) return setOn(false)
    area.current.classList.remove("linely-ready")
    setLeaving(true)
    setTimeout(() => {
      setOn(false)
      setLeaving(false)
    }, 450)
  }, [])
  const start = () => {
    setPaused(false)
    setLeaving(false)
    setOn(true)
  }

  // Build the veil and the lens inside the area once, when the mode starts.
  useEffect(() => {
    if (!on) return
    const el = document.querySelector<HTMLElement>("[data-linely-area]")
    if (!el) return
    area.current = el
    el.classList.add("linely-on")
    const v = document.createElement("div")
    v.className = "linely-veil"
    v.setAttribute("aria-hidden", "true")
    const l = document.createElement("div")
    l.className = "linely-pill"
    l.setAttribute("aria-hidden", "true")
    el.append(l, v)
    veil.current = v
    lens.current = l

    const remeasure = () => setLines(measureLines(el))
    remeasure()
    const ro = new ResizeObserver(remeasure)
    ro.observe(el)
    return () => {
      ro.disconnect()
      placed.current = false
      el.classList.remove("linely-on", "linely-ready")
      v.remove()
      l.remove()
    }
  }, [on])

  // Flow: move down one line at a reading pace, then end on its own.
  useEffect(() => {
    if (!on || paused || !lines.length) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const t = setTimeout(() => {
      if (i >= lines.length - 1) stop()
      else setI(i + 1)
    }, 1900)
    return () => clearTimeout(t)
  }, [on, paused, i, lines.length, stop])

  // Keys and clicks, like the app: arrows move, Esc stops, a click picks a line.
  useEffect(() => {
    if (!on) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") stop()
      else if (e.key === "ArrowDown") setI((k) => Math.min(k + 1, lines.length - 1))
      else if (e.key === "ArrowUp") setI((k) => Math.max(k - 1, 0))
      else if (e.key === " ") setPaused((p) => !p)
      else return
      e.preventDefault()
    }
    const onClick = (e: MouseEvent) => {
      const el = area.current
      if (!el || (e.target as HTMLElement).closest("a, button")) return
      const y = e.clientY - el.getBoundingClientRect().top
      const k = lines.findIndex((L) => y >= L.top - 4 && y <= L.bottom + 4)
      if (k >= 0) setI(k)
    }
    window.addEventListener("keydown", onKey)
    area.current?.addEventListener("click", onClick)
    const el = area.current
    return () => {
      window.removeEventListener("keydown", onKey)
      el?.removeEventListener("click", onClick)
    }
  }, [on, lines, stop])

  // Place the veil's clear band and the lens on the current line.
  useEffect(() => {
    if (!on || !lines.length || !veil.current || !lens.current || !area.current) return
    // First placement: start on the line that holds the trigger, and put the
    // lens there without a glide, so it fades in where it belongs.
    const first = !placed.current
    if (first) {
      const link = area.current.querySelector("[data-linely-start]")
      if (link) {
        const box = area.current.getBoundingClientRect()
        const r = link.getBoundingClientRect()
        const mid = (r.top + r.bottom) / 2 - box.top
        const k = lines.findIndex((L) => mid >= L.top && mid <= L.bottom)
        if (k >= 0 && k !== i) {
          setI(k)
          return
        }
      }
    }
    const L = lines[i]
    if (!L) return
    const pad = 5
    if (first) {
      veil.current.style.transition = "none"
      lens.current.style.transition = "none"
    }
    veil.current.style.setProperty("--lt", `${L.top - pad}px`)
    veil.current.style.setProperty("--lb", `${L.bottom + pad}px`)
    const s = lens.current.style
    s.width = `${L.right - L.left + 28}px`
    s.height = `${L.bottom - L.top + pad * 2}px`
    s.transform = `translate3d(${L.left - 14}px, ${L.top - pad}px, 0)`
    if (first) {
      placed.current = true
      void lens.current.offsetWidth
      veil.current.style.transition = ""
      lens.current.style.transition = ""
      const el = area.current
      requestAnimationFrame(() => el.classList.add("linely-ready"))
      return
    }
    // Keep the line near the middle of the screen as it moves down.
    const r = area.current!.getBoundingClientRect()
    const y = r.top + L.top
    if (y < innerHeight * 0.25 || y > innerHeight * 0.7) {
      scrollBy({ top: y - innerHeight * 0.4, behavior: "smooth" })
    }
  }, [on, i, lines])

  return (
    <>
      <button
        type="button"
        data-linely-start
        data-goatcounter-click="linely-try"
        onClick={(e) => {
          e.currentTarget.blur()
          if (on) stop()
          else start()
        }}
        aria-pressed={on}
        className="linely-try"
      >
        {/* three lines, one in focus: a tiny Linely that plays on its own */}
        <span aria-hidden="true" className="linely-try-mark">
          <i />
          <i />
          <i />
        </span>
        <span className="pill-text">{on ? "Reading with Linely" : children}</span>
      </button>
      {on && createPortal(
        <span role="toolbar" aria-label="Linely" className={leaving ? "linely-bar linely-bar-out" : "linely-bar"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/linely-icon.png" alt="" width={18} height={18} className="size-[18px] rounded-[5px]" />
          <button type="button" onClick={() => setPaused((p) => !p)} className="linely-bar-btn">
            {paused ? "Flow" : "Pause"}
          </button>
          <span className="linely-bar-hint">↑ ↓ or click a line</span>
          <a href="https://destucr.github.io/linely/" data-goatcounter-click="linely-download" className="linely-bar-btn linely-bar-get">
            Get Linely
          </a>
          <button type="button" onClick={stop} aria-label="Stop reading with Linely" className="linely-bar-btn">
            Done
          </button>
        </span>,
        document.body,
      )}
    </>
  )
}
