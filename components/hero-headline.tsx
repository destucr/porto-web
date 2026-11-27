"use client"

import { useEffect, useState } from "react"

// A goal may name a brand; its mark then sits right before the name, the way
// app icons sit before app names in the rest of the page.
type Logo = "yc" | "appstore" | "producthunt" | "tiktok"
type Goal = { text: string; logo?: { mark: Logo; before: string } }

const APPSTORE_A =
  "M8.8086 14.9194l6.1107-11.0368c.0837-.1513.1682-.302.2437-.4584.0685-.142.1267-.2854.1646-.4403.0803-.3259.0588-.6656-.066-.9767-.1238-.3095-.3417-.5678-.6201-.7355a1.4175 1.4175 0 0 0-.921-.1924c-.3207.043-.6135.1935-.8443.4288-.1094.1118-.1996.2361-.2832.369-.092.1463-.175.2979-.259.4492l-.3864.6979-.3865-.6979c-.0837-.1515-.1667-.303-.2587-.4492-.0837-.1329-.1739-.2572-.2835-.369-.2305-.2353-.5233-.3857-.844-.429a1.4181 1.4181 0 0 0-.921.1926c-.2784.1677-.4964.426-.6203.7355-.1246.311-.1461.6508-.066.9767.038.155.0962.2984.1648.4403.0753.1564.1598.307.2437.4584l1.248 2.2543-4.8625 8.7825H2.0295c-.1676 0-.3351-.0007-.5026.0092-.1522.009-.3004.0284-.448.0714-.3108.0906-.5822.2798-.7783.548-.195.2665-.3006.5929-.3006.9279 0 .3352.1057.6612.3006.9277.196.2683.4675.4575.7782.548.1477.043.296.0623.4481.0715.1675.01.335.009.5026.009h13.0974c.0171-.0357.059-.1294.1-.2697.415-1.4151-.6156-2.843-2.0347-2.843zM3.113 18.5418l-.7922 1.5008c-.0818.1553-.1644.31-.2384.4705-.067.1458-.124.293-.1611.452-.0785.3346-.0576.6834.0645 1.0029.1212.3175.3346.583.607.7549.2727.172.5891.2416.9013.1975.3139-.044.6005-.1986.8263-.4402.1072-.1148.1954-.2424.2772-.3787.0902-.1503.1714-.3059.2535-.4612L6 19.4636c-.0896-.149-.9473-1.4704-2.887-.9218m20.5861-3.0056a1.4707 1.4707 0 0 0-.779-.5407c-.1476-.0425-.2961-.0616-.4483-.0705-.1678-.0099-.3352-.0091-.503-.0091H18.648l-4.3891-7.817c-.6655.7005-.9632 1.485-1.0773 2.1976-.1655 1.0333.0367 2.0934.546 3.0004l5.2741 9.3933c.084.1494.167.299.2591.4435.0837.131.1739.2537.2836.364.231.2323.5238.3809.8449.4232.3192.0424.643-.0244.9217-.1899.2784-.1653.4968-.4204.621-.7257.1246-.3072.146-.6425.0658-.9641-.0381-.1529-.0962-.2945-.165-.4346-.0753-.1543-.1598-.303-.2438-.4524l-1.216-2.1662h1.596c.1677 0 .3351.0009.5029-.009.1522-.009.3007-.028.4483-.0705a1.4707 1.4707 0 0 0 .779-.5407A1.5386 1.5386 0 0 0 24 16.452a1.539 1.539 0 0 0-.3009-.9158Z"

const TIKTOK_NOTE =
  "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"

function Mark({ mark }: { mark: Logo }) {
  if (mark === "yc")
    return (
      <svg viewBox="0 0 32 32" className="goal-logo" aria-hidden="true">
        <rect width="32" height="32" fill="#f26522" />
        <path fill="#fff" d="M14.6 17.7 9.3 7.6h2.6l3.1 6.4c.2.4.4.9.6 1.3l.6-1.3 3.1-6.4h2.4l-5.3 10.1v6.7h-1.8z" />
      </svg>
    )
  if (mark === "tiktok")
    // the note in white with TikTok's cyan and red offset behind it, on black
    return (
      <svg viewBox="0 0 32 32" className="goal-logo goal-logo-rounded" aria-hidden="true">
        <rect width="32" height="32" fill="#000" />
        <g transform="translate(5.6 5.2) scale(0.86)">
          <path fill="#25f4ee" transform="translate(-0.8 -0.8)" d={TIKTOK_NOTE} />
          <path fill="#fe2c55" transform="translate(0.8 0.8)" d={TIKTOK_NOTE} />
          <path fill="#fff" d={TIKTOK_NOTE} />
        </g>
      </svg>
    )
  if (mark === "appstore")
    // the App Store icon: white A on Apple's blue
    return (
      <svg viewBox="0 0 32 32" className="goal-logo goal-logo-rounded" aria-hidden="true">
        <rect width="32" height="32" fill="#0d84ff" />
        <path fill="#fff" transform="translate(6.4 6.4) scale(0.8)" d={APPSTORE_A} />
      </svg>
    )
  return (
    <svg viewBox="0 0 31 31" className="goal-logo goal-logo-round" aria-hidden="true">
      <circle cx="15.5" cy="15.5" r="15.5" fill="#ff6154" />
      <path
        fill="#fff"
        d="M17.43 15.96h-4.34v-4.65h4.34a2.33 2.33 0 1 1 0 4.65m0-7.75h-7.4v15.5h3.06v-4.65h4.34c2.96 0 5.37-2.43 5.37-5.43s-2.4-5.42-5.37-5.42"
      />
    </svg>
  )
}

function GoalText({ goal }: { goal: Goal }) {
  if (!goal.logo) return <>{goal.text}</>
  const { before, mark } = goal.logo
  return (
    <>
      {before}
      <Mark mark={mark} />
      {goal.text.slice(before.length)}
    </>
  )
}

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
                <GoalText goal={goal} />
              </span>
            )
          })}
        </span>
      </span>
    </h1>
  )
}
