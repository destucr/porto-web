import Image from "next/image"
import { HeroHeadline } from "@/components/hero-headline"

export function HeroSection() {
  return (
    <section className="pt-10 md:pt-14">
      <p className="reveal meta mb-3" style={{ animationDelay: "0ms" }}>
        Destu Cikal
      </p>
      <HeroHeadline
        goals={[
          { text: "anyone to open it." },
          { text: "it profitable." },
          { text: "to $10k MRR." },
          { text: "a million users." },
        ]}
      />
      <p className="reveal mt-4 max-w-[38rem] text-[1.125rem] leading-[1.75] text-foreground/85" style={{ animationDelay: "80ms" }}>
        My day job is{" "}
        <Image
          src="/images/tring-icon.webp"
          alt=""
          width={20}
          height={20}
          className="inline-block size-5 rounded-[5px] border border-border align-[-3px] mr-1"
          unoptimized
        />
        <a
          href="https://apps.apple.com/us/app/tring-by-pegadaian/id1350501409"
          target="_blank"
          rel="noopener noreferrer"
          className="essay-link text-foreground"
        >
          Tring!
        </a>
        , the app of Pegadaian, Indonesia&apos;s state-owned gold and pawn company.
      </p>
    </section>
  )
}
