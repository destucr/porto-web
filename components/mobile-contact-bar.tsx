"use client"

import { useEffect, useState } from "react"

// Phones only: once the reader has scrolled past the hero, a small bar sits
// within thumb reach with the two ways to get in touch, as equal choices.
// "Copy email" copies the address, like the email in the contact paragraph
// (many people on phones write from Gmail or LinkedIn, not the Mail app);
// LinkedIn opens the profile. The bar hides when the contact paragraph is on
// screen, so the two never show at once.
//
// It does not react to scroll direction: momentum scrolling and the bounce at
// the page ends flip the direction many times a second on phones, which made
// it flicker. Show and hide points are apart (hysteresis), so it can't flicker
// at the edge either.
export function MobileContactBar({ email, linkedin }: { email: string; linkedin: string }) {
  const [pastHero, setPastHero] = useState(false)
  const [contactVisible, setContactVisible] = useState(false)
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      window.location.href = `mailto:${email}`
      return
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const vh = window.innerHeight
      // show past 35% of a screen, hide again only above 20%
      setPastHero((was) => (was ? y > vh * 0.2 : y > vh * 0.35))
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    const contact = document.getElementById("contact")
    const io = contact
      ? new IntersectionObserver(([entry]) => setContactVisible(entry.isIntersecting), { threshold: 0.9 })
      : null
    if (contact && io) io.observe(contact)

    return () => {
      window.removeEventListener("scroll", onScroll)
      io?.disconnect()
    }
  }, [])

  const shown = pastHero && !contactVisible

  return (
    <div className={`contact-bar sm:hidden ${shown ? "is-shown" : ""}`} aria-hidden={!shown}>
      <button type="button" onClick={copyEmail} data-goatcounter-click="bar-copy-email" className="contact-bar-item" tabIndex={shown ? 0 : -1} aria-live="polite">
        {copied ? "Copied" : "Copy email"}
      </button>
      <span className="contact-bar-divider" aria-hidden="true" />
      <a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        data-goatcounter-click="bar-linkedin"
        className="contact-bar-item"
        tabIndex={shown ? 0 : -1}
      >
        LinkedIn ↗
      </a>
    </div>
  )
}
