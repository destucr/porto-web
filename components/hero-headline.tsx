"use client"

import { useEffect, useState } from "react"

type Goal = { text: string }

// The hero headline. Its last line is a vertical ticker of goals finishing
// "The other half is getting": the current goal at full strength and the next
// one waiting faded just below it. Each step slides the stack up one line, so
// the faded goal rises into place and lights up. The first two goals are
// repeated at the end, so on the last step the faded line below still shows
// the right next goal; once the slide finishes, the stack resets to the start
// with no transition, which looks identical, so the loop has no visible seam.
const SLIDE_MS = 600 // keep in step with .goal-ticker-stack in globals.css
export function HeroHeadline({ goals, interval = 2200 }: { goals: Goal[]; interval?: number }) {
  const [step, setStep] = useState(0)
  const [animate, setAnimate] = useState(true)
  const items = [...goals, goals[0], goals[1 % goals.length]]

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      if (document.hidden) return
      setAnimate(true)
      setStep((s) => s + 1)
    }, interval)
    return () => window.clearInterval(id)
  }, [interval])

  // After sliding onto the repeated first goal, reset to the real one with
  // no transition. A timer rather than transitionend, which can be skipped
  // (a background tab, for one) and would leave the loop stuck.
  useEffect(() => {
    if (step !== goals.length) return
    const id = window.setTimeout(() => {
      setAnimate(false)
      setStep(0)
    }, SLIDE_MS + 50)
    return () => window.clearTimeout(id)
  }, [step, goals.length])

  const current = step % goals.length

  return (
    <h1
      className="reveal font-serif text-[clamp(1.375rem,4.2vw,2.25rem)] leading-[1.15] font-normal sm:font-medium tracking-[-0.015em]"
      style={{ animationDelay: "40ms" }}
    >
      <span className="block">Writing the app is half the job.</span>{" "}
      <span className="block">The other half is getting</span>{" "}
      <span className="sr-only">{goals[current].text}</span>
      <span className="goal-ticker" aria-hidden="true">
        <span
          className={`goal-ticker-stack${animate ? "" : " no-anim"}`}
          style={{ transform: `translateY(${-step * 1.15}em)` }}
        >
          {items.map((goal, i) => {
            const distance = i - step
            return (
              <span
                key={i}
                className={`goal-ticker-item${animate ? "" : " no-anim"}`}
                data-distance={distance === 0 ? "0" : distance === 1 ? "1" : "far"}
              >
                {goal.text}
              </span>
            )
          })}
        </span>
      </span>
    </h1>
  )
}
