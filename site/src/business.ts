/**
 * ─────────────────────────────────────────────────────────────
 *  SK JAIN & SONS — every business fact on the website lives here.
 *  Edit this one file and rebuild; the page, the SEO tags, the
 *  Google structured data and the sitemap all update together.
 *
 *  Fields marked TODO were not public on the listing we found.
 *  Fill them in (they should match your Google Business Profile
 *  exactly — same name, address and phone everywhere helps local SEO).
 * ─────────────────────────────────────────────────────────────
 */

export const business = {
  name: 'S K Jain & Sons',
  legalName: 'S K Jain And Sons',
  tagline: 'Amritsari ethnic wear & embroidery material, straight from the maker',
  description:
    'Manufacturer, wholesaler and supplier of Punjabi suits, phulkari, kurtis, palazzo sets and dupattas, plus laces, zari and embroidery threads, beads and tilla — Katra Ahluwalia, near the Golden Temple, Amritsar.',

  /** The live address of the site, no trailing slash. Set once you deploy. */
  siteUrl: 'https://sk-jain-and-sons.vercel.app', // change if you buy a custom domain

  /** Main number: digits only with country code. */
  phone: '919888485910',
  /** Second shop number (shown on the page, also in Google data). */
  phone2: '919888355910',
  /** WhatsApp number, digits only with country code. Leave '' to reuse `phone`. */
  whatsapp: '',
  /** TODO: optional */
  email: '',

  address: {
    street: 'Outside Jain Street, Jalebi Wala Chowk, Katra Ahluwalia, Bazar Bikaneria',
    landmark: 'Near Kulwant Kulcha Wala, near the Golden Temple',
    city: 'Amritsar',
    region: 'Punjab',
    postalCode: '143006',
    country: 'IN',
  },

  /** TODO: paste the "Share → Link" from your Google Maps listing for exact directions. */
  mapsUrl: '',
  /** Used for the embedded map when mapsUrl is not a place link. */
  mapsQuery: 'S K Jain And Sons, Katra Ahluwalia, Amritsar 143006',
  /** TODO: your Google review link (Google Business Profile → Ask for reviews). */
  reviewUrl: '',

  /** 24h times, IST. Sunday closed. */
  hours: [
    { day: 'Monday', open: '10:00', close: '19:00' },
    { day: 'Tuesday', open: '10:00', close: '19:00' },
    { day: 'Wednesday', open: '10:00', close: '19:00' },
    { day: 'Thursday', open: '10:00', close: '19:00' },
    { day: 'Friday', open: '10:00', close: '19:00' },
    { day: 'Saturday', open: '10:00', close: '19:00' },
    { day: 'Sunday', open: null, close: null },
  ] as { day: string; open: string | null; close: string | null }[],

  businessTypes: ['Manufacturer', 'Wholesaler', 'Supplier'],

  /** Optional social links. Empty ones are hidden. */
  social: {
    instagram: 'https://www.instagram.com/namah_asr/',
    facebook: '',
    youtube: '',
  },

  /**
   * TODO: real shop / product photos. Drop files in /public/gallery/ and list them here,
   * e.g. { src: '/gallery/phulkari-1.jpg', alt: 'Red phulkari dupatta with gold thread' }.
   * The gallery section appears automatically once this has photos.
   */
  gallery: [] as { src: string; alt: string }[],
}

export const collections = [
  {
    slug: 'punjabi-suits',
    name: 'Punjabi Suits',
    pa: 'ਪੰਜਾਬੀ ਸੂਟ',
    blurb: 'Readymade and unstitched Punjabi suits, from daily wear to wedding salwar suits.',
    items: ['Readymade suits', 'Unstitched suits', 'Wedding salwar suits', 'Churidar suits'],
    tone: 'from-[#7a1f2b] to-[#b3263a]',
  },
  {
    slug: 'phulkari',
    name: 'Phulkari Suits & Dupattas',
    pa: 'ਫੁਲਕਾਰੀ',
    blurb: 'Amritsar’s signature embroidery, on suits and on dupattas.',
    items: ['Phulkari suits', 'Phulkari dupattas'],
    tone: 'from-[#c2185b] to-[#e8a33d]',
  },
  {
    slug: 'kurtis',
    name: 'Kurtis',
    pa: 'ਕੁੜਤੀ',
    blurb: 'Cotton, rayon, georgette, chikan and handloom kurtis, short and long.',
    items: ['Cotton & rayon', 'Georgette & chikan', 'Party wear', 'Long & short'],
    tone: 'from-[#0f5c4d] to-[#1f8a6f]',
  },
  {
    slug: 'palazzo-sets',
    name: 'Palazzo & Kurti Sets',
    pa: 'ਪਲਾਜ਼ੋ',
    blurb: 'Kurti-pant sets, palazzo suits, chikan and rayon palazzos.',
    items: ['Palazzo suits', 'Kurti pant sets', 'Chikan palazzo', 'Rayon palazzo'],
    tone: 'from-[#3b2a6b] to-[#6a4fb0]',
  },
  {
    slug: 'designer-suits',
    name: 'Anarkali & Designer Suits',
    pa: 'ਡਿਜ਼ਾਈਨਰ',
    blurb: 'Anarkalis and designer suits for festive and party wear.',
    items: ['Anarkali suits', 'Designer suits', 'Fancy suits'],
    tone: 'from-[#8a5a00] to-[#d49a1f]',
  },
  {
    slug: 'dupattas',
    name: 'Dupattas',
    pa: 'ਦੁਪੱਟਾ',
    blurb: 'Banarasi, silk, cotton, printed and designer dupattas.',
    items: ['Banarasi', 'Silk', 'Printed', 'Cotton & designer'],
    tone: 'from-[#9c2f6b] to-[#d1557f]',
  },
  {
    slug: 'woolen-suits',
    name: 'Woolen Suits',
    pa: 'ਊਨੀ ਸੂਟ',
    blurb: 'Unstitched woolen suits for Punjab winters.',
    items: ['Unstitched woolen suits'],
    tone: 'from-[#3e4a5c] to-[#6b7d96]',
  },
  {
    slug: 'dress-material',
    name: 'Dress Material',
    pa: 'ਕੱਪੜਾ',
    blurb: 'Golden Temple bazaar dress materials, ready for your tailor.',
    items: ['Suit pieces', 'Dress materials'],
    tone: 'from-[#5a3a1f] to-[#9a6a3c]',
  },
].map((c) => ({ ...c, group: 'wear' as const }))

/** Laces & embroidery material range (Instagram: @namah_asr) */
export const materials = [
  {
    slug: 'laces',
    name: 'Laces & Borders',
    pa: 'ਲੇਸ',
    blurb: 'All types of laces and borders for suits, dupattas and lehengas.',
    items: ['Fancy laces', 'Borders', 'Gota & zari lace'],
    tone: 'from-[#7a1f2b] to-[#c2185b]',
  },
  {
    slug: 'zari-thread',
    name: 'Zari Threads',
    pa: 'ਜ਼ਰੀ',
    blurb: 'Gold and silver zari threads for hand and machine work.',
    items: ['Gold zari', 'Silver zari', 'Coloured zari'],
    tone: 'from-[#8a5a00] to-[#e8a33d]',
  },
  {
    slug: 'embroidery-thread',
    name: 'Embroidery Threads',
    pa: 'ਧਾਗਾ',
    blurb: 'Embroidery threads in every shade — including the silk-look floss used for phulkari.',
    items: ['Embroidery threads', 'Phulkari threads', 'All shades'],
    tone: 'from-[#0f5c4d] to-[#3b2a6b]',
  },
  {
    slug: 'beads-tilla',
    name: 'Beads, Tilla & Material',
    pa: 'ਮੋਤੀ · ਤਿੱਲਾ',
    blurb: 'Beads, tilla and everything else your embroidery work needs.',
    items: ['Beads', 'Tilla', 'Sequins & stones', 'Embroidery material'],
    tone: 'from-[#9c2f6b] to-[#e8a33d]',
  },
].map((c) => ({ ...c, group: 'material' as const }))

export const allRanges = [...collections, ...materials]

export const faqs = [
  {
    q: 'Where is S K Jain & Sons located?',
    a: `Outside Jain Street, Jalebi Wala Chowk, Katra Ahluwalia, Bazar Bikaneria, Amritsar 143006 — near Kulwant Kulcha Wala, a short walk from the Golden Temple.`,
  },
  {
    q: 'What are your shop timings?',
    a: 'Monday to Saturday, 10:00 AM to 7:00 PM. Closed on Sunday.',
  },
  {
    q: 'Do you sell wholesale?',
    a: 'Yes. We are manufacturers, wholesalers and suppliers of women’s ethnic wear. Shopkeepers and resellers can send their requirement on WhatsApp or visit the shop.',
  },
  {
    q: 'What do you sell?',
    a: 'Two ranges. Ethnic wear: Punjabi suits, phulkari suits and dupattas, kurtis (cotton, rayon, georgette, chikan, handloom), palazzo and kurti-pant sets, anarkali and designer suits, unstitched woolen suits and dress materials. Embroidery material: all types of laces, zari threads, embroidery threads, beads and tilla.',
  },
  {
    q: 'Do you sell laces and embroidery material for boutiques and tailors?',
    a: 'Yes — laces, borders, zari and embroidery threads, beads and tilla, in retail and wholesale quantities. See our latest stock on Instagram @namah_asr or ask on WhatsApp.',
  },
  {
    q: 'What is your phone number?',
    a: 'Call or WhatsApp +91 98884 85910, or call +91 98883 55910.',
  },
  {
    q: 'Can I see the latest designs before visiting?',
    a: 'Yes — message us on WhatsApp with what you are looking for and we will share current designs.',
  },
]

/* ── derived helpers ─────────────────────────────────────────── */

export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}`

export const whatsappNumber = business.whatsapp || business.phone

export function whatsappLink(message = `Hello ${business.name}, I'd like to know about your latest designs.`) {
  if (!whatsappNumber) return ''
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const telLink = business.phone ? `tel:+${business.phone}` : ''

export const directionsLink =
  business.mapsUrl ||
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(business.mapsQuery)}`

export const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(business.mapsQuery)}&output=embed`

export function formatPhone(digits: string) {
  // 919888485123 -> +91 98884 85123
  const m = digits.match(/^(\d{2})(\d{5})(\d{5})$/)
  return m ? `+${m[1]} ${m[2]} ${m[3]}` : `+${digits}`
}

const to12h = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${suffix}`
}
export const hoursLabel = (h: { open: string | null; close: string | null }) =>
  h.open && h.close ? `${to12h(h.open)} – ${to12h(h.close)}` : 'Closed'

/** schema.org structured data for Google (ClothingStore + FAQPage). */
export function structuredData() {
  const days = business.hours.filter((h) => h.open)
  const store: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ClothingStore',
    '@id': `${business.siteUrl}/#store`,
    name: business.name,
    alternateName: business.legalName,
    description: business.description,
    url: business.siteUrl,
    image: `${business.siteUrl}/og-image.png`,
    logo: `${business.siteUrl}/logo.png`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    areaServed: ['Amritsar', 'Punjab', 'India'],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: days.map((d) => d.day),
        opens: days[0]?.open,
        closes: days[0]?.close,
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Ethnic wear, laces & embroidery material',
      itemListElement: allRanges.map((c) => ({
        '@type': 'OfferCatalog',
        name: c.name,
        description: c.blurb,
      })),
    },
    knowsAbout: allRanges.map((c) => c.name),
  }
  if (business.phone) store.telephone = `+${business.phone}`
  if (business.phone2)
    store.contactPoint = [business.phone, business.phone2].map((n) => ({ '@type': 'ContactPoint', telephone: `+${n}`, contactType: 'sales', areaServed: 'IN' }))
  if (business.email) store.email = business.email
  if (business.mapsUrl) store.hasMap = business.mapsUrl
  const sameAs = Object.values(business.social).filter(Boolean)
  if (sameAs.length) store.sameAs = sameAs

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  return [store, faq]
}
