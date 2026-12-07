// Every brand's 144px full-color app icon lives at /logos/<key>.webp.
// Bump LOGO_VERSION whenever a logo file is replaced, so browsers (phones
// especially) fetch the new image instead of showing a cached old one.
export const LOGO_VERSION = 5

export const brands = {
  pippit: "Pippit",
  superprofile: "SuperProfile",
  coinviral: "CoinViral",
  journey: "Journey",
  sourceready: "Source Ready",
  makeugc: "MakeUGC",
  omi: "Omi",
  evadegpt: "EvadeGPT",
  promote: "Promote",
  unrot: "Unrot",
  hixai: "HIX.AI",
  airalo: "Airalo",
  whop: "Whop",
  cluely: "Cluely",
  openart: "OpenArt",
  primexbt: "PrimeXBT",
  klap: "Klap",
  incogni: "Incogni",
  vmeg: "VMEG",
  pixara: "Pixara",
  apob: "Apob AI",
  invo: "Invo",
  enhancv: "Enhancv",
  unidays: "UNiDAYS",
  equitybee: "EquityBee",
  voiceos: "VoiceOS",
  blip: "Blip",
  clothlink: "ClothLink",
  remitly: "Remitly",
} as const

export type BrandKey = keyof typeof brands

// Where each "Trusted by" logo links. Only addresses confirmed to belong to
// the brand; leave one out rather than guess.
export const brandLinks: Partial<Record<BrandKey, string>> = {
  pippit: "https://www.pippit.ai",
  superprofile: "https://superprofile.bio",
  journey: "https://apps.apple.com/app/id6749665109",
  sourceready: "https://www.sourceready.com",
  makeugc: "https://www.makeugc.ai",
  omi: "https://www.omi.me",
  promote: "https://promote.fun",
  unrot: "https://apps.apple.com/app/id6746537171",
  hixai: "https://hix.ai",
  airalo: "https://www.airalo.com",
  whop: "https://whop.com",
  cluely: "https://cluely.com",
  openart: "https://openart.ai",
  primexbt: "https://primexbt.com",
  klap: "https://klap.app",
  incogni: "https://incogni.com",
  vmeg: "https://www.vmeg.ai",
  pixara: "https://www.pixara.ai",
  apob: "https://www.apob.ai",
  enhancv: "https://enhancv.com",
  unidays: "https://www.myunidays.com",
  equitybee: "https://equitybee.com",
  voiceos: "https://voiceos.com",
  blip: "https://withblip.com",
  clothlink: "https://clothlink.com",
  remitly: "https://www.remitly.com",
}

export const brandLogo = (key: BrandKey) =>
  `/logos/${key}.webp?v=${LOGO_VERSION}`
