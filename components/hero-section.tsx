import Image from "next/image"
import { HeroHeadline } from "@/components/hero-headline"

export function HeroSection() {
  return (
    <section className="pt-10 md:pt-14">
      <p className="reveal meta mb-3" style={{ animationDelay: "0ms" }}>
        Destu Cikal
      </p>
      {/* the rotating line changes, so Linely mode dims it but does not stop on it */}
      <div data-linely-skip>
      <HeroHeadline
        goals={[
          { text: "the first sale." },
          { text: "it on TikTok's FYP.", logo: { mark: "tiktok", before: "it on " } },
          { text: "a five-star review." },
          { text: "#1 on Product Hunt.", logo: { mark: "producthunt", before: "#1 on " } },
          { text: "to $10k MRR." },
          { text: "into YC.", logo: { mark: "yc", before: "into " } },
          { text: "a million users." },
          { text: "App of the Year.", logo: { mark: "appstore", before: "" } },
        ]}
      />
      </div>
      <p className="reveal mt-4 max-w-[38rem] text-[1.125rem] leading-[1.75] text-foreground/85" style={{ animationDelay: "80ms" }}>
        I&apos;m an iOS developer at{" "}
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
          data-goatcounter-click="tring-appstore"
          className="essay-link text-foreground"
        >
          Tring! by Pegadaian
        </a>
        , bringing gold investment, pawn, and financing services to mobile.
      </p>
    </section>
  )
}
