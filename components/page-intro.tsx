import type { ReactNode } from "react"

// The top of an inner page, set like the home page's hero: a small label, the
// headline in the same face and size, and one line of body text.
export function PageIntro({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="pt-10 pb-10 md:pt-14 md:pb-12">
      <p className="reveal meta mb-3">{label}</p>
      <h1
        className="reveal font-serif text-[clamp(1.375rem,4.2vw,2.25rem)] leading-[1.15] font-normal tracking-[-0.015em] sm:font-medium"
        style={{ animationDelay: "40ms" }}
      >
        {title}
      </h1>
      {children && (
        <p
          className="reveal mt-4 max-w-[38rem] text-[1.125rem] leading-[1.75] text-foreground/85"
          style={{ animationDelay: "80ms" }}
        >
          {children}
        </p>
      )}
    </section>
  )
}
