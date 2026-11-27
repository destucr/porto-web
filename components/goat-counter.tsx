"use client"

import Script from "next/script"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"

type GoatCounter = {
  count: (vars: { path: string; title?: string; event?: boolean }) => void
}
declare global {
  interface Window {
    goatcounter?: GoatCounter & { no_onload?: boolean; no_events?: boolean }
  }
}

const ENDPOINT = "https://destucikal.goatcounter.com/count"

// GoatCounter: cookie-free page and click counts (destucikal.goatcounter.com).
// Its script only counts the first load and binds clicks present at load, but
// this site changes pages without reloading. So the automatic counting is off,
// and this component counts each page as the path changes and every click on
// an element with data-goatcounter-click, wherever it is rendered.
// GoatCounter skips localhost by itself, so local testing is never counted.
export function GoatCounterAnalytics() {
  const pathname = usePathname()
  const counted = useRef<string | null>(null)

  const countPage = (path: string) => {
    if (counted.current === path || !window.goatcounter?.count) return
    counted.current = path
    window.goatcounter.count({ path })
  }

  useEffect(() => {
    countPage(pathname)
  }, [pathname])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-goatcounter-click]")
      const name = el?.dataset.goatcounterClick
      if (!name || !window.goatcounter?.count) return
      window.goatcounter.count({ path: name, title: el.dataset.goatcounterTitle, event: true })
    }
    document.addEventListener("click", onClick, { capture: true })
    return () => document.removeEventListener("click", onClick, { capture: true })
  }, [])

  return (
    <Script
      src="https://gc.zgo.at/count.js"
      strategy="afterInteractive"
      data-goatcounter={ENDPOINT}
      data-goatcounter-settings='{"no_onload": true, "no_events": true}'
      onLoad={() => countPage(window.location.pathname)}
    />
  )
}
