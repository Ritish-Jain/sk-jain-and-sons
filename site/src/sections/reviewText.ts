/**
 * Review wording for the review helper, in the way Amritsar customers actually write:
 * plain English, Hinglish, or a Punjabi mix, always in English (Roman) letters.
 * Drafts are built from the customer's own taps; with nothing tapped they get a short,
 * general starting line they can change before posting.
 */
export type Style = 'en' | 'hi' | 'pa'
export const styles: { id: Style | 'any'; label: string }[] = [
  { id: 'any', label: 'Mix it up' },
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'Hinglish' },
  { id: 'pa', label: 'Punjabi mix' },
]

type Bank = Record<Style, readonly string[]>

export const highlights: { label: string; says: Bank }[] = [
  {
    label: 'Good fabric quality',
    says: {
      en: ['the fabric quality is really good', 'the material is soft and feels like it will last'],
      hi: ['kapda bahut accha quality ka hai', 'material ekdum solid hai, quality top class'],
      pa: ['kapde di quality bahut vadiya aa', 'material ekdum first class hai ji'],
    },
  },
  {
    label: 'Lots of variety',
    says: {
      en: ['there is a lot of variety to choose from', 'they have so many designs and colours'],
      hi: ['variety bahut zyada hai, sab kuch mil jata hai', 'itne saare designs aur colours hain'],
      pa: ['variety bahut zyada aa', 'ainne designs te colours ne, dil khush ho gaya'],
    },
  },
  {
    label: 'Fair prices',
    says: {
      en: ['the prices are fair', 'it is good value for money'],
      hi: ['rates bhi bilkul sahi hain', 'price reasonable hai, value for money'],
      pa: ['rate vi bilkul theek ne', 'paise vasool, rate bahut vadiya'],
    },
  },
  {
    label: 'Helpful staff',
    says: {
      en: ['the staff were helpful and patient', 'they helped me pick the right one'],
      hi: ['bhaiya ji ne bahut patience se sab dikhaya', 'staff bahut helpful hai, ache se guide kiya'],
      pa: ['veer ji ne bade pyaar naal sab dikhaya', 'staff bahut changa te helpful aa'],
    },
  },
  {
    label: 'Good wholesale rates',
    says: {
      en: ['the wholesale rates are good', 'they give good rates for bulk orders'],
      hi: ['wholesale rates bahut ache hain', 'bulk mein lene pe acha rate mil jata hai'],
      pa: ['wholesale de rate bahut vadiya ne', 'bulk vich lao taan rate hor vi changa'],
    },
  },
  {
    label: 'Quick service',
    says: {
      en: ['the service was quick', 'everything was packed quickly'],
      hi: ['service fast hai, zyada wait nahi karna pada', 'jaldi se pack karke de diya'],
      pa: ['service bahut fast aa', 'jhat pat pack karke de ditta'],
    },
  },
  {
    label: 'Easy to find',
    says: {
      en: ['it is easy to find, a short walk from the Golden Temple', 'the location near the Golden Temple is very convenient'],
      hi: ['Golden Temple se paidal hi pahunch jaate hain', 'location bahut convenient hai, Darbar Sahib ke paas'],
      pa: ['Darbar Sahib ton paidal hi aa jaanda', 'location bahut sohni aa, Golden Temple de bilkul kol'],
    },
  },
  {
    label: 'Open late',
    says: {
      en: ['it is open early and late, which helped', 'they are open till 11:30 at night'],
      hi: ['raat 11:30 tak khula rehta hai, bahut convenient', 'subah jaldi aur raat der tak khula hai'],
      pa: ['raat 11:30 tak khulli rehndi aa', 'savere jaldi te raat nu der tak khulli aa'],
    },
  },
]

const openers: Record<Style, readonly ((b: string) => string)[]> = {
  en: [(b) => `Bought ${b} from S K Jain & Sons.`, (b) => `Got ${b} from S K Jain & Sons in Katra Ahluwalia.`, (b) => `Shopped for ${b} at S K Jain & Sons.`],
  hi: [(b) => `S K Jain & Sons se ${b} liye.`, (b) => `Yahan se ${b} kharide, S K Jain & Sons Amritsar.`, (b) => `${cap(b)} lene S K Jain & Sons gaye the.`],
  pa: [(b) => `S K Jain & Sons ton ${b} lye.`, (b) => `Ithon ${b} khareede, S K Jain & Sons Amritsar.`, (b) => `${cap(b)} layi S K Jain & Sons gaye si.`],
}
const generalOpeners: Bank = {
  en: ['Visited S K Jain & Sons near the Golden Temple.', 'Nice shop for ethnic wear in Katra Ahluwalia, Amritsar.'],
  hi: ['S K Jain & Sons Golden Temple ke paas ek acchi dukaan hai.', 'Amritsar mein suits ke liye badhiya dukaan hai.'],
  pa: ['S K Jain & Sons, Golden Temple de kol bahut vadiya dukaan aa.', 'Amritsar vich suits layi changi dukaan aa.'],
}
const generalPraise: Bank = {
  en: ['Good collection and friendly people.', 'Nice experience overall.'],
  hi: ['Collection accha hai aur log bhi friendly hain.', 'Overall experience bahut badhiya raha.'],
  pa: ['Collection vadiya te log vi bahut changge ne.', 'Overall experience bahut changa reha.'],
}
const closers: Bank = {
  en: ['Would recommend.', 'Will visit again.', 'Happy with my purchase.'],
  hi: ['Zaroor jaana chahiye!', 'Phir se aayenge.', 'Highly recommended!'],
  pa: ['Zaroor jao ji!', 'Fer aavange.', 'Dil khush ho gaya!'],
}
const and: Record<Style, string> = { en: 'and', hi: 'aur', pa: 'te' }

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
const pick = <T,>(xs: readonly T[], rnd: () => number) => xs[Math.floor(rnd() * xs.length)]
const join = (xs: string[], word: string) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} ${word} ${xs[xs.length - 1]}`)

/** Builds a review from what the customer tapped; with nothing tapped, a short general one. */
export function buildDraft(bought: string[], liked: string[], style: Style | 'any' = 'any', rnd: () => number = Math.random) {
  const lang: Style = style === 'any' ? pick(['en', 'hi', 'pa'] as const, rnd) : style
  const parts: string[] = []
  parts.push(bought.length ? pick(openers[lang], rnd)(join(bought.map((b) => b.toLowerCase()), and[lang])) : pick(generalOpeners[lang], rnd))
  const says = highlights.filter((h) => liked.includes(h.label)).map((h) => pick(h.says[lang], rnd))
  parts.push(says.length ? `${cap(join(says, and[lang]))}.` : pick(generalPraise[lang], rnd))
  parts.push(pick(closers[lang], rnd))
  return parts.join(' ')
}
