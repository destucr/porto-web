"use client"

import { useEffect, useRef, useState } from "react"

// "Switch your keys off": for 10 seconds this page ignores every key, the way
// Keypause does for the whole Mac. The pill turns dark and its light band
// drains as time runs out. Every key pressed shows up on the little keycap,
// goes down, and the pill shakes: the key did nothing. A click ends it early,
// just like the app, where the mouse always brings the keys back.

const SECONDS = 10

function label(e: KeyboardEvent) {
  const names: Record<string, string> = {
    " ": "Space",
    Meta: "⌘",
    Shift: "⇧",
    Alt: "⌥",
    Control: "⌃",
    Enter: "↵",
    Backspace: "⌫",
    Tab: "⇥",
    Escape: "esc",
    CapsLock: "⇪",
    ArrowUp: "↑",
    ArrowDown: "↓",
    ArrowLeft: "←",
    ArrowRight: "→",
  }
  return names[e.key] ?? (e.key.length === 1 ? e.key.toUpperCase() : e.key.slice(0, 3).toLowerCase())
}

export function TryKeypause({ children }: { children: React.ReactNode }) {
  const [left, setLeft] = useState(0)
  const [run, setRun] = useState(0)
  const [key, setKey] = useState<{ name: string; n: number } | null>(null)
  const [back, setBack] = useState(false)
  const pill = useRef<HTMLButtonElement>(null)
  const cap = useRef<HTMLSpanElement>(null)
  const on = left > 0

  // countdown, then a short "keys back on"
  useEffect(() => {
    if (!on) return
    const t = setTimeout(() => {
      if (left === 1) setBack(true)
      setLeft((s) => s - 1)
    }, 1000)
    return () => clearTimeout(t)
  }, [on, left])

  useEffect(() => {
    if (!back) return
    const t = setTimeout(() => setBack(false), 1800)
    return () => clearTimeout(t)
  }, [back])

  // swallow every key while off, and show what was pressed
  useEffect(() => {
    if (!on) return
    const swallow = (e: KeyboardEvent) => {
      e.preventDefault()
      e.stopImmediatePropagation()
      setKey((k) => ({ name: label(e), n: (k?.n ?? 0) + 1 }))
      // a held key repeats; only the first press moves things
      if (e.repeat || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      const ease = "cubic-bezier(.32,.72,0,1)"
      cap.current?.animate(
        [
          { transform: "translateY(0)" },
          { transform: "translateY(1.5px)", boxShadow: "inset 0 0 0 1px rgb(255 255 255 / .35), 0 0 0 transparent", offset: 0.3 },
          { transform: "translateY(0)" },
        ],
        { duration: 360, easing: ease },
      )
      pill.current?.animate(
        [
          { transform: "translateX(0)" },
          { transform: "translateX(-3px)" },
          { transform: "translateX(2px)" },
          { transform: "translateX(0)" },
        ],
        { duration: 300, easing: ease },
      )
    }
    window.addEventListener("keydown", swallow, true)
    return () => window.removeEventListener("keydown", swallow, true)
  }, [on])

  const text = back ? "Keys back on" : !on ? children : key ? `${key.name} did nothing` : "Keys off. Try typing"
  const glyph = back ? "✓" : on && key ? (key.name === "Space" ? "␣" : key.name.slice(0, 3)) : ""

  return (
    <button
      ref={pill}
      type="button"
      data-goatcounter-click="keypause-try"
      onClick={(e) => {
        e.currentTarget.blur()
        setKey(null)
        if (on) {
          setLeft(0)
          setBack(true)
        } else {
          setBack(false)
          setLeft(SECONDS)
          setRun((r) => r + 1)
        }
      }}
      aria-pressed={on}
      className="kp-try"
    >
      {on && <span key={`t${run}`} aria-hidden="true" className="kp-try-time" style={{ animationDuration: `${SECONDS}s` }} />}
      <span ref={cap} aria-hidden="true" className="kp-try-cap">
        {glyph}
      </span>
      {/* fades in when the state changes, not on every key, so typing never flickers */}
      <span key={back ? "back" : !on ? "idle" : key ? "key" : "off"} className="pill-text relative" aria-live="polite">
        {text}
      </span>
      {on && (
        <span aria-hidden="true" className="kp-try-left tnum">
          {left}
        </span>
      )}
    </button>
  )
}
