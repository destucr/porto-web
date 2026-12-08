import Link from "next/link"
import Image from "next/image"
import { HeroSection } from "@/components/hero-section"
import { CopyEmail } from "@/components/copy-email"
import { AcademyChip } from "@/components/academy-chip"
import { MobileContactBar } from "@/components/mobile-contact-bar"
import { TryLinely } from "@/components/try-linely"
import { TryKeypause } from "@/components/try-keypause"

export default function Home() {
  return (
    <div className="pb-16">
      <div data-linely-area className="relative isolate">
      <HeroSection />

      <div className="mt-4 space-y-4 leading-[1.75] text-foreground/85 max-w-[38rem]">
        <p className="reveal" style={{ animationDelay: "60ms" }}>
          I also make free Mac apps.{" "}
          <Image
            src="/images/linely-icon.png"
            alt=""
            width={20}
            height={20}
            className="inline-block size-5 rounded-[5px] border border-border align-[-3px] mr-1"
            unoptimized
          />
          <Link href="/projects/linely" data-goatcounter-click="linely-how-built" className="essay-link text-foreground">
            Linely
          </Link>{" "}
          keeps the line you&apos;re reading in focus and fades the rest. <TryLinely>Read this page with it</TryLinely>
        </p>

        <p className="reveal" style={{ animationDelay: "80ms" }}>
          <Image
            src="/images/keypause-icon.png"
            alt=""
            width={20}
            height={20}
            className="inline-block size-5 rounded-[5px] border border-border align-[-3px] mr-1"
            unoptimized
          />
          <Link href="/projects/keypause" data-goatcounter-click="keypause-how-built" className="essay-link text-foreground">
            Keypause
          </Link>{" "}
          turns every key off while you clean the keyboard. <TryKeypause>Switch your keys off</TryKeypause>
        </p>

        <p className="reveal" style={{ animationDelay: "100ms" }}>
          Next is{" "}
          <Image
            src="/images/urai-icon.png"
            alt=""
            width={20}
            height={20}
            className="inline-block size-5 rounded-[5px] border border-border align-[-3px] mr-1"
            unoptimized
          />
          <a href="https://urai.destucikal.site" data-goatcounter-click="urai" className="essay-link text-foreground">
            Urai
          </a>
          , a place to share what you learn from programming books. The iPhone beta opens soon.
        </p>

        <p className="reveal" style={{ animationDelay: "120ms" }}>
          I learned to build apps at the{" "}
          <AcademyChip />
          , where I made{" "}
          <Link href="/projects/tiny-app-baby-heartbeat-listener" data-goatcounter-click="home-tiny" className="essay-link text-foreground">Tiny</Link>,{" "}
          <Link href="/projects/telly-bisindo-sign-language-learning" data-goatcounter-click="home-telly" className="essay-link text-foreground">Telly</Link> and{" "}
          <Link href="/projects/solari-running-companion" data-goatcounter-click="home-solari" className="essay-link text-foreground">Solari</Link>.{" "}
          <Link href="/projects" data-goatcounter-click="everything-ive-made" className="essay-link text-foreground whitespace-nowrap">
            Everything I&apos;ve made →
          </Link>
        </p>
      </div>
      </div>

      <div className="reveal phone-row mt-8 md:mt-10 -mx-5 px-5 flex items-start gap-4 overflow-x-auto snap-x snap-mandatory sm:mx-0 sm:px-0 sm:overflow-visible sm:justify-center sm:gap-5" style={{ animationDelay: "160ms" }}>
        {[
          { slug: "tiny-app-baby-heartbeat-listener", name: "Tiny", src: "/images/tiny-livelisten-start.webp", alt: "Tiny app, live listening session" },
          { slug: "telly-bisindo-sign-language-learning", name: "Telly", src: "/images/telly-home-course.webp", alt: "Telly app, course home" },
          { slug: "solari-running-companion", name: "Solari", src: "/images/solari-runhome.webp", alt: "Solari app, home with stats" },
        ].map((app) => (
          <figure key={app.slug} className="w-[64%] shrink-0 snap-center sm:w-48 sm:shrink">
            <Link
              href={`/projects/${app.slug}`}
              aria-label={`${app.name} case study`}
              data-goatcounter-click={`home-screenshot-${app.name.toLowerCase()}`}
              className="block transition-transform duration-300 ease-out hover:scale-[1.03]"
            >
              {/* The corner radius scales with the frame (14% of its width, as on an
                  iPhone), and the border is drawn on top of the image so the clipped
                  corner never shows a dark fringe inside it. */}
              <span className="relative block overflow-hidden rounded-[14%/6.45%] bg-muted">
                <span className="relative block aspect-[393/852]">
                  <Image
                    src={app.src}
                    alt={app.alt}
                    fill
                    sizes="(max-width: 639px) 64vw, 192px"
                    className="object-cover object-top"
                    unoptimized
                  />
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit] border-2 border-foreground"
                />
              </span>
            </Link>
            <figcaption className="meta tnum mt-3 text-center">
              {app.name}
            </figcaption>
          </figure>
        ))}
      </div>


      <div className="mt-10 space-y-4 leading-[1.75] text-foreground/85 max-w-[38rem]">
        <p id="contact" className="reveal scroll-mt-16" style={{ animationDelay: "200ms" }}>
          I&apos;m open to freelance work or a new full time role. Write to me at{" "}
          <CopyEmail email="destucr@gmail.com" event="contact-copy-email" />, or message me on{" "}
          <Link
            href="https://linkedin.com/in/destucikal"
            target="_blank"
            rel="noopener noreferrer"
            data-goatcounter-click="contact-linkedin"
            className="essay-link text-foreground"
          >
            LinkedIn
          </Link>
          .
        </p>
      </div>
      <MobileContactBar email="destucr@gmail.com" linkedin="https://linkedin.com/in/destucikal" />
    </div>
  )
}
