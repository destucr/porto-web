// One quiet line: name and city on the left, three ways to find me on the
// right (below on phones).
const LINKS = [
  { label: "GitHub", href: "https://github.com/destucr" },
  { label: "LinkedIn", href: "https://linkedin.com/in/destucikal" },
  { label: "Email", href: "mailto:destucr@gmail.com" },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="wrap flex flex-col gap-3 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="meta">© {new Date().getFullYear()} Destu Cikal · Jakarta</p>
        <ul className="meta -mx-2 flex">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                data-goatcounter-click={`footer-${link.label.toLowerCase()}`}
                {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-block px-2 py-2 transition-colors hover:text-foreground focus-visible:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
