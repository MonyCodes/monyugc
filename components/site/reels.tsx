"use client"

import * as React from "react"
import { Play, X } from "lucide-react"

import { cn } from "@/lib/utils"

import { Reveal } from "@/components/site/reveal"
import { BrandLabel } from "@/components/site/brand-label"
import type { BrandKey } from "@/lib/brands"
import { clipMeta, moreReels, poster, video } from "@/lib/showcase"

/** A clip in a small black phone frame (like the old Canva portfolio).
    Hover plays it muted; tap opens it full screen with sound. */
function VideoTile({
  id,
  brand,
  meta,
  wide = false,
  onOpen,
}: {
  id: string
  brand: BrandKey
  meta: string
  wide?: boolean
  onOpen: () => void
}) {
  const ref = React.useRef<HTMLVideoElement>(null)

  const play = () => ref.current?.play().catch(() => {})
  const stop = () => {
    const el = ref.current
    if (!el) return
    el.pause()
    el.currentTime = 0
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={play}
      onMouseLeave={stop}
      className="group block w-full text-left focus-visible:outline-none"
    >
      <span className={cn("relative block w-full overflow-hidden", wide ? "aspect-video" : "aspect-[9/16]", " rounded-[18px] border-[4px] border-black bg-neutral-800 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-focus-visible:ring-2 group-focus-visible:ring-ring sm:rounded-[24px] sm:border-[6px]")}>
        <video
          ref={ref}
          src={video(id)}
          poster={poster(id)}
          muted
          loop
          playsInline
          preload="none"
          className="h-full w-full object-cover"
        />
        {/* notch */}
        <span hidden={wide} className="pointer-events-none absolute top-1.5 left-1/2 h-1.5 w-1/4 -translate-x-1/2 rounded-full bg-black sm:top-2 sm:h-2" />
        <span className="pointer-events-none absolute top-1/2 left-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-black shadow-lg transition group-hover:scale-110 group-hover:opacity-0 sm:size-11">
          <Play className="ml-0.5 size-4 fill-current sm:size-5" />
        </span>
      </span>
      <span className="mt-2 block px-0.5">
        <BrandLabel
          brand={brand}
          className="text-xs text-foreground/85 sm:text-sm"
          iconClassName="size-5 rounded-[6px] sm:size-6 sm:rounded-[7px]"
        />
        {meta && (
          <span className="mt-0.5 block truncate text-[11px] text-muted-foreground sm:text-xs">
            {meta}
          </span>
        )}
      </span>
    </button>
  )
}

export function Reels() {
  const [open, setOpen] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null)
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open])

  const active = open ? moreReels.find((c) => c.id === open) : null
  const meta = (c: (typeof moreReels)[number]) =>
    [c.title, clipMeta(c)].filter(Boolean).join(" · ")

  return (
    <section id="reels" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
      <div className="flex flex-col items-center text-center">
        <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          More reels
        </h2>
        <p className="mt-3 max-w-lg text-muted-foreground">
          Tap any clip to watch it with sound.
        </p>
      </div>

      {/* Small phones, all the same size: three to a row on phones, four on bigger screens. */}
      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4 sm:gap-x-7 sm:gap-y-10">
        {moreReels.map((c, i) => (
          <Reveal
            key={c.id}
            delay={(i % 4) * 0.05}
            className={cn(c.wide && "col-span-3 self-center")}
          >
            <VideoTile
              wide={c.wide}
              id={c.id}
              brand={c.brand}
              meta={meta(c)}
              onOpen={() => setOpen(c.id)}
            />
          </Reveal>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setOpen(null)}
        >
          <button
            aria-label="Close"
            className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            onClick={() => setOpen(null)}
          >
            <X className="size-5" />
          </button>
          <div
            className={cn(
              "flex w-full flex-col",
              active.wide
                ? "max-w-[min(94vw,calc(80svh*1.7778))]"
                : "max-w-[min(94vw,calc(100svh*0.5625))]"
            )}
            onClick={(e) => e.stopPropagation()}
          >
            <video
              key={active.id}
              src={video(active.id)}
              poster={poster(active.id)}
              autoPlay
              controls
              loop
              playsInline
              className="w-full rounded-2xl bg-black shadow-2xl"
            />
            <div className="mt-3 flex items-center justify-between gap-3 text-sm text-white">
              <BrandLabel brand={active.brand} className="text-base" />
              <span className="truncate text-white/60">{meta(active)}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
