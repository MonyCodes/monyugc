import Image from "next/image"
import { Mail } from "lucide-react"

import { Reveal } from "@/components/site/reveal"
import { InstagramIcon, TikTokIcon } from "@/components/site/icons"
import { Sparkle, PopLines } from "@/components/site/sparkles"
import { lilita, script, serif } from "@/components/site/fonts"
import { cn } from "@/lib/utils"
import about from "@/public/photos/about.webp"
import crown from "@/public/photos/crown.webp"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-14 pb-16 md:grid-cols-[1.15fr_.85fr] md:pt-20 md:pb-24">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              UGC Creator &middot; Creative Strategist &middot; UGC Coach
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            {/* THE / MONY / YANG lockup with the crown, from the original Canva page */}
            <h1 aria-label="The Mony Yang" className="relative mt-6 inline-block pt-7 pl-1 text-foreground">
              <span className={cn(serif.className, "absolute top-0 left-0 text-4xl italic sm:text-5xl")}>
                THE
              </span>
              <span className="relative ml-10 inline-block rounded-full border border-border bg-card px-7 py-1 shadow-[0_6px_0_rgba(0,0,0,0.12)]">
                <span className={cn(script.className, "text-6xl leading-none sm:text-7xl md:text-8xl")}>
                  MONY
                </span>
                <Image
                  src={crown}
                  alt=""
                  className="absolute -top-9 -right-10 w-20 rotate-[14deg] sm:w-24"
                  sizes="96px"
                />
              </span>
              <span className={cn(lilita.className, "mt-1 ml-24 block text-5xl leading-none sm:text-6xl md:text-7xl")}>
                YANG
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">
              I make POV, b-roll voiceover and before/after ads for tech brands
              &mdash; the kind people actually watch to the end.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="mailto:contact@mediabymony.com"
                className="inline-flex max-w-full items-center gap-2 truncate rounded-full bg-primary px-4 py-3 text-[13px] font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 sm:px-5 sm:text-sm"
              >
                <Mail className="size-4 shrink-0" />
                contact@mediabymony.com
              </a>
              <div className="flex items-center gap-2">
                <a
                  aria-label="TikTok @mony_ugcs"
                  href="https://www.tiktok.com/@mony_ugcs"
                  className="grid size-11 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-secondary"
                >
                  <TikTokIcon className="size-4" />
                </a>
                <a
                  aria-label="Instagram @mony_ugcs"
                  href="https://www.instagram.com/mony_ugcs"
                  className="grid size-11 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-secondary"
                >
                  <InstagramIcon className="size-4" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-4 text-xs tracking-[0.18em] text-muted-foreground uppercase">
              tiktok @mony_ugcs&nbsp;&nbsp;/&nbsp;&nbsp;insta @mony_ugcs
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative">
          <div className="relative mx-auto w-full max-w-xs">
            <div className="absolute -inset-3 -rotate-2 rounded-[1.25rem] bg-accent/25" />
            <div className="relative overflow-hidden rounded-[1rem] border border-border bg-card shadow-xl">
              <Image
                src={about}
                alt="Mony Yang"
                placeholder="blur"
                priority
                className="aspect-[4/5] w-full object-cover"
                sizes="(max-width: 768px) 80vw, 320px"
              />
            </div>
            <PopLines className="top-[-6%] left-[-22%] w-[34%] -rotate-12" />
            <PopLines className="right-[-20%] bottom-[8%] w-[34%] rotate-[160deg]" delay={-0.2} />
            <Sparkle className="top-[-18%] right-[-24%] w-[52%]" />
            <div className="absolute -bottom-4 -left-4 rotate-[-4deg] rounded-xl bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-lg">
              ads people actually watch
            </div>
          </div>
        </Reveal>
      </div>

      <div className="dashed-rule mx-auto h-px max-w-6xl opacity-40" />
    </section>
  )
}
