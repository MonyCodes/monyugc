import { Reveal } from "@/components/site/reveal"
import { brandLinks, brandLogo, brands, type BrandKey } from "@/lib/brands"

// Every brand, newest deals first. Replaces the old sliding "Trusted by" bar.
const WALL: BrandKey[] = [
  "voiceos",
  "blip",
  "clothlink",
  "remitly",
  "equitybee",
  "unidays",
  "enhancv",
  "airalo",
  "primexbt",
  "klap",
  "incogni",
  "apob",
  "pixara",
  "openart",
  "vmeg",
  "journey",
  "makeugc",
  "hixai",
  "invo",
  "sourceready",
  "superprofile",
  "unrot",
  "promote",
  "coinviral",
  "whop",
  "pippit",
  "omi",
  "evadegpt",
  "cluely",
]

function Tile({ brand }: { brand: BrandKey }) {
  const inner = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={brandLogo(brand)}
        alt=""
        width={64}
        height={64}
        loading="lazy"
        draggable={false}
        className="size-11 rounded-[12px] shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_3px_10px_rgba(0,0,0,0.08)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-3deg] sm:size-14 sm:rounded-[15px] lg:size-16 lg:rounded-[17px] dark:shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
      />
      <span className="mt-2 w-full truncate text-[11px] font-semibold tracking-[-0.01em] text-foreground/80 sm:text-xs lg:text-sm">
        {brands[brand]}
      </span>
    </>
  )
  const cls =
    "group flex flex-col items-center rounded-2xl px-1 py-3 text-center transition-colors hover:bg-card"
  const href = brandLinks[brand]
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  )
}

export function LogoWall() {
  return (
    <section
      aria-labelledby="trusted-title"
      className="mx-auto max-w-5xl px-5 pt-6 pb-12 sm:pb-16"
    >
      <div className="flex flex-col items-center text-center">
        <h2
          id="trusted-title"
          className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl"
        >
          Trusted by
        </h2>
        <p className="mt-3 text-muted-foreground">
          Tap a logo to check out the brand.
        </p>
      </div>
      <Reveal>
        <ul className="mt-8 flex flex-wrap justify-center">
          {WALL.map((b) => (
            <li key={b} className="basis-1/5 sm:basis-1/6 lg:basis-1/8">
              <Tile brand={b} />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
