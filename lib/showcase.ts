import type { BrandKey } from "@/lib/brands"

// Each clip is /reels/<id>.mp4 with a /reels/<id>.webp first frame.
// title, format, platform and views are optional: they show up next to the
// brand label once filled in.
export type Clip = {
  id: string
  brand: BrandKey
  title?: string
  format?: "POV Style" | "B-roll Voiceover" | "Before & After"
  platform?: "TikTok" | "Instagram Reels"
  views?: string
  /** Horizontal (16:9) clip: shown three phones wide. */
  wide?: boolean
}

// "Top Performers" carousel. It loops, so the page opens on MakeUGC in the
// centre with Enhancv + Journey on its left and Airalo + EquityBee on its right.
export const topPerformers: Clip[] = [
  { id: "makeugc", brand: "makeugc" },
  { id: "airalo", brand: "airalo" },
  { id: "equitybee-1", brand: "equitybee" },
  { id: "unrot", brand: "unrot" },
  { id: "unidays", brand: "unidays" },
  { id: "klap", brand: "klap" },
  { id: "journey-2", brand: "journey" },
  { id: "apob", brand: "apob" },
  { id: "journey-1", brand: "journey" },
  { id: "enhancv", brand: "enhancv" },
]

// "More reels": the first three form the top row, the rest the gallery.
// Newest first.
export const moreReels: Clip[] = [
  { id: "voiceos", brand: "voiceos" },
  { id: "blip", brand: "blip" },
  { id: "clothlink", brand: "clothlink" },
  { id: "journey-pov", brand: "journey", title: "POV style" },
  { id: "equitybee-2", brand: "equitybee" },
  { id: "primexbt", brand: "primexbt" },
  { id: "incogni-1", brand: "incogni" },
  { id: "pixara", brand: "pixara" },
  { id: "openart", brand: "openart" },
  { id: "makeugc-walkthrough", brand: "makeugc", title: "Walkthrough" },
  { id: "makeugc-case-study", brand: "makeugc", title: "Case study" },
  { id: "makeugc-showcase", brand: "makeugc", title: "Showcase" },
  { id: "makeugc-user-walkthrough", brand: "makeugc", title: "User walkthrough" },
  { id: "makeugc-tutorial", brand: "makeugc", title: "Tutorial" },
  { id: "hixai", brand: "hixai" },
  { id: "incogni-2", brand: "incogni" },
  { id: "pippit", brand: "pippit" },
  { id: "journey-3", brand: "journey" },
  { id: "journey-4", brand: "journey" },
  // From the old Canva portfolio, most-viewed first.
  { id: "promote-1-3m", brand: "promote", views: "1.3M views" },
  { id: "promote-498k", brand: "promote", views: "498K views" },
  { id: "unrot-450k", brand: "unrot", views: "450.5K plays" },
  { id: "promote-424k", brand: "promote", views: "424K views" },
  { id: "promote-416k", brand: "promote", views: "416K views" },
  { id: "unrot-57k", brand: "unrot", views: "57.6K views" },
  { id: "promote-32k", brand: "promote", views: "32.1K views" },
  { id: "unrot-all-the-things", brand: "unrot" },
  { id: "superprofile-have-you", brand: "superprofile" },
  { id: "superprofile-200-10k", brand: "superprofile" },
  { id: "superprofile-clipping", brand: "superprofile" },
  { id: "superprofile-grew", brand: "superprofile" },
  { id: "journey-showcase", brand: "journey", title: "Showcase" },
  // Last row: both Remitly cuts side by side.
  { id: "remitly", brand: "remitly", title: "Vertical" },
  { id: "remitly-wide", brand: "remitly", title: "Horizontal", wide: true },
]

export const clipMeta = (c: Clip) =>
  [c.format, c.platform, c.views].filter(Boolean).join(" · ")

export const video = (id: string) => `/reels/${id}.mp4`
export const poster = (id: string) => `/reels/${id}.webp`
