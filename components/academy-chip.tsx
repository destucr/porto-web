"use client"

import { useState } from "react"

// The Apple Developer Academy chip, after Apple's WWDC26 key art, whose idea
// is light moving over metal. A click plays that out: a highlight rakes across
// the metal logo while its amber edge light travels over and slowly back, a
// thin anamorphic streak flashes out from the logo like a keynote film flare,
// and the same light carries on across the name. Every click replays it.
const APPLE_PATH =
  "M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"

export function AcademyChip() {
  const [flare, setFlare] = useState(0)

  return (
    <button
      type="button"
      className={`academy-glass${flare ? " is-lit" : ""}`}
      onClick={() => setFlare((n) => n + 1)}
      aria-label="Apple Developer Academy @BINUS"
    >
      {flare > 0 && (
        <>
          <span key={`streak-${flare}`} className="academy-streak" aria-hidden="true" />
          <span className="academy-sweep-clip" aria-hidden="true">
            <span key={`sweep-${flare}`} className="academy-sweep" />
          </span>
        </>
      )}
      <svg key={`apple-${flare}`} viewBox="0 0 814 1000" className="academy-apple" aria-hidden="true">
        <defs>
          {/* dark metal at the top, lit to white at the bottom */}
          <linearGradient id="academy-apple-metal" x1="0" y1="0" x2="0.15" y2="1">
            <stop offset="0" stopColor="#3a3d46" />
            <stop offset="0.38" stopColor="#9aa3b8" />
            <stop offset="0.6" stopColor="#f4f6fb" />
            <stop offset="1" stopColor="#ffffff" />
          </linearGradient>
          {/* warm hotspot on the left edge; on click it travels across fast
              and drifts back slowly */}
          <radialGradient id="academy-apple-amber" cx="0.06" cy="0.5" r="0.32">
            <stop offset="0" stopColor="#ffb265" stopOpacity="0.95" />
            <stop offset="1" stopColor="#ffb265" stopOpacity="0" />
            {flare > 0 && (
              <animate
                attributeName="cx"
                values="0.06;0.9;0.06"
                keyTimes="0;0.28;1"
                calcMode="spline"
                keySplines="0.2 0.8 0.3 1;0.5 0 0.2 1"
                dur="2.4s"
                begin="0s"
              />
            )}
          </radialGradient>
          {/* a band of light that rakes across the metal on click */}
          <linearGradient id="academy-apple-rake" x1="0" y1="0" x2="1" y2="0.35">
            <stop offset="0.35" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="0.53" stopColor="#cfe0ff" stopOpacity="0.7" />
            <stop offset="0.65" stopColor="#ffffff" stopOpacity="0" />
            {flare > 0 && (
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                values="-1 0;1 0"
                keyTimes="0;1"
                calcMode="spline"
                keySplines="0.45 0 0.15 1"
                dur="1.5s"
                begin="0s"
                fill="freeze"
              />
            )}
          </linearGradient>
        </defs>
        <path fill="url(#academy-apple-metal)" d={APPLE_PATH} />
        <path fill="url(#academy-apple-amber)" d={APPLE_PATH} />
        {flare > 0 && <path fill="url(#academy-apple-rake)" d={APPLE_PATH} />}
      </svg>
      <span className="academy-glass-label" aria-hidden="true">
        Apple Developer Academy @BINUS
      </span>
    </button>
  )
}
