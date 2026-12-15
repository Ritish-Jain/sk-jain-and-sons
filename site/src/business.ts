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

  /** Number used by every "Call" button. Digits only with country code. */
  phone: '919888355910',
  /** Second call number, shown alongside the first. */
  phone2: '919888485910',
  /** Number used by every WhatsApp button and the enquiry form. */
  whatsapp: '919815088002',
  /** The phone on the Google Business Profile — used in Google structured data so name/address/phone match. */
  googlePhone: '919888485910',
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

  /** Google Business Profile identifiers (from the live Google listing). */
  placeId: 'ChIJr_pgaql8GTkRT5uXYHPrw4Q',
  mapsCid: '9566748914239380303',
  plusCode: 'JVCH+Q9 Amritsar, Punjab',
  geo: { lat: 31.6219758, lng: 74.878382 },
  /** Landmarks (distances measured from the Google pin). */
  landmarks: 'about 300 m from the Golden Temple (Sri Harmandir Sahib) and 200 m from Jallianwala Bagh',
  googleCategory: 'Designer Clothing Store',
  mapsUrl: 'https://www.google.com/maps/place/S+K+Jain+And+Sons/@31.6219758,74.878382,17z/data=!4m6!3m5!1s0x39197ca96a60faaf:0x84c3eb7360979b4f!8m2!3d31.6219758!4d74.878382!16s%2Fg%2F11cndjcp8s',
  mapsQuery: 'S K Jain And Sons, Katra Ahluwalia, Amritsar 143006',
  reviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJr_pgaql8GTkRT5uXYHPrw4Q',
  reviewsUrl: 'https://search.google.com/local/reviews?placeid=ChIJr_pgaql8GTkRT5uXYHPrw4Q',

  /** Google rating as shown on the profile (update occasionally). */
  rating: { value: 5.0, count: 14 },
  /** Real Google reviews, quoted verbatim with reviewer names as published on Google. */
  reviews: [
    { author: 'Gurav Aditi', text: 'This store exceeded my expectations! The variety of clothing is impressive, and everything is of excellent quality. The pricing is fair, and the customer service is exceptional. I will definitely be returning for more shopping.' },
    { author: 'Deep Mowade', text: 'The collection at this store is fantastic! The clothes are both stylish and durable. What impressed me the most was their excellent customer service. If you’re looking for high-quality clothing at great prices, this is the place to go!' },
    { author: 'Lovkush Gour', text: 'I’m so happy I discovered this shop! The outfits are trendy and well-made, and the prices are perfect for the quality they offer. The staff was very attentive and helpful throughout my visit. A wonderful experience overall!' },
  ],
  /** Latest news (mirrors the newest Google Business post). Leave '' to hide the banner. */
  announcement: 'Winter woollen suits are now in stock — readymade & unstitched',
  attributes: ['Women-owned', 'In-store shopping', 'In-store pick-up', 'Delivery'],

  /** 24h times, IST — matches Google Business Profile (open every day). */
  hours: [
    { day: 'Monday', open: '05:30', close: '23:30' },
    { day: 'Tuesday', open: '05:30', close: '23:30' },
    { day: 'Wednesday', open: '05:30', close: '23:30' },
    { day: 'Thursday', open: '05:30', close: '23:30' },
    { day: 'Friday', open: '05:30', close: '23:30' },
    { day: 'Saturday', open: '05:30', close: '23:30' },
    { day: 'Sunday', open: '05:30', close: '23:30' },
  ] as { day: string; open: string | null; close: string | null }[],

  businessTypes: ['Manufacturer', 'Wholesaler', 'Supplier'],

  /** Optional social links. Empty ones are hidden. */
  social: {
    instagram: 'https://www.instagram.com/swag_nal_style/',
    /** Laces & embroidery material account */
    instagramLaces: 'https://www.instagram.com/namah_asr/',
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
    items: ['Fancy laces', 'Borders', 'Zari lace'],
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
    a: `Outside Jain Street, Jalebi Wala Chowk, Katra Ahluwalia, Bazar Bikaneria, Amritsar 143006 — near Kulwant Kulcha Wala, about 300 m from the Golden Temple and 200 m from Jallianwala Bagh.`,
  },
  {
    q: 'What are your shop timings?',
    a: 'We are open every day, including Sunday, from 5:30 AM to 11:30 PM — early for Golden Temple morning visitors and late into the night.',
  },
  {
    q: 'Is there a suit shop near the Golden Temple that is open late?',
    a: 'Yes — S K Jain & Sons in Katra Ahluwalia is a short walk from the Golden Temple, near Jalebi Wala Chowk, and is open till 11:30 PM every day.',
  },
  {
    q: 'Do you have winter woollen suits?',
    a: 'Yes. Readymade and unstitched woollen Punjabi suits are in stock now, along with phulkari dupattas and Amritsari suits — retail and wholesale.',
  },
  {
    q: 'Do you sell wholesale?',
    a: 'Yes — retail and wholesale. We are manufacturers, wholesalers and suppliers of women’s ethnic wear. Shopkeepers, boutiques and resellers can send their requirement on WhatsApp or visit the shop. In-store pick-up and delivery are available.',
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
    a: 'WhatsApp 098150 88002 to check colours, sizes and latest designs. To call the shop, ring 098883 55910 or 098884 85910.',
  },
  {
    q: 'Can I see the latest designs before visiting?',
    a: 'Yes — message us on WhatsApp with what you are looking for and we will share current designs.',
  },
]

/** Search phrases this page targets (used in meta keywords + structured data). */
export const seoKeywords = [
  // brand
  'S K Jain and Sons', 'SK Jain and Sons Amritsar', 'S K Jain & Sons Katra Ahluwalia', 'S.K. Jain & Sons', 'SK Jain suits Amritsar',
  // location intent
  'suit shop near Golden Temple', 'Punjabi suit shop near Golden Temple', 'clothes shop near Golden Temple Amritsar',
  'shopping near Golden Temple', 'shopping near Jallianwala Bagh', 'Katra Ahluwalia suits', 'Katra Ahluwalia market',
  'Bazar Bikaneria Amritsar', 'Jalebi Wala Chowk Amritsar', 'Amritsar shopping open late', 'shop open till 11:30 PM Amritsar',
  'Amritsar market open Sunday', 'Golden Temple market shopping',
  // ethnic wear
  'Punjabi suits Amritsar', 'Amritsari suits', 'salwar suits Amritsar', 'ladies suits Amritsar',
  'readymade suits Amritsar', 'unstitched suits Amritsar', 'suit material Amritsar', 'dress material Amritsar',
  'woollen suits Amritsar', 'woolen Punjabi suits', 'winter suits Amritsar', 'phulkari dupatta Amritsar', 'phulkari suits Amritsar',
  'phulkari Amritsar', 'kurtis Amritsar', 'kurti wholesale Amritsar', 'palazzo suits Amritsar', 'anarkali suits Amritsar',
  'designer suits Amritsar', 'wedding suits Amritsar', 'dupatta shop Amritsar', 'designer clothing store Amritsar', 'women clothing store Amritsar',
  // wholesale
  'ladies suits wholesale Amritsar', 'suits wholesaler Amritsar', 'Punjabi suit manufacturer Amritsar', 'wholesale suits near Golden Temple',
  // embroidery material
  'laces Amritsar', 'lace shop Amritsar', 'zari thread Amritsar', 'embroidery thread wholesale Amritsar', 'phulkari thread',
  'tilla work material', 'beads for embroidery Amritsar', 'embroidery material Amritsar',
  // Hindi / Punjabi
  'पंजाबी सूट अमृतसर', 'फुलकारी दुपट्टा अमृतसर', 'ऊनी सूट अमृतसर', 'लेडीज सूट होलसेल अमृतसर', 'स्वर्ण मंदिर के पास सूट की दुकान',
  'ਪੰਜਾਬੀ ਸੂਟ ਅੰਮ੍ਰਿਤਸਰ', 'ਫੁਲਕਾਰੀ ਦੁਪੱਟਾ', 'ਦਰਬਾਰ ਸਾਹਿਬ ਨੇੜੇ ਸੂਟ',
]

/* ── derived helpers ─────────────────────────────────────────── */

export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}`

export const whatsappNumber = business.whatsapp || business.phone

export function whatsappLink(message = `Hello ${business.name}, I'd like to know about your latest designs.`) {
  if (!whatsappNumber) return ''
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const telLink = business.phone ? `tel:+${business.phone}` : ''

export const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(business.mapsQuery)}${business.placeId ? `&destination_place_id=${business.placeId}` : ''}`

export const mapEmbedSrc = business.mapsCid
  ? `https://maps.google.com/maps?cid=${business.mapsCid}&output=embed`
  : `https://www.google.com/maps?q=${encodeURIComponent(business.mapsQuery)}&output=embed`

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
/** "Open every day, 5:30 AM – 11:30 PM" when all days match */
export function hoursSummary() {
  const open = business.hours.filter((h) => h.open)
  const same = open.every((h) => h.open === open[0]?.open && h.close === open[0]?.close)
  if (open.length === 7 && same) return `Open every day, ${hoursLabel(open[0])}`
  return business.hours.map((h) => `${h.day.slice(0, 3)} ${hoursLabel(h)}`).join(' · ')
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
    hasMap: business.mapsUrl,
    geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
    currenciesAccepted: 'INR',
    slogan: business.tagline,
    keywords: seoKeywords.join(', '),
    priceRange: '₹',
    amenityFeature: business.attributes.map((a) => ({ '@type': 'LocationFeatureSpecification', name: a, value: true })),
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
  store.telephone = `+${business.googlePhone || business.phone}`
  store.contactPoint = [
    ...[business.phone, business.phone2].filter(Boolean).map((n) => ({ '@type': 'ContactPoint', telephone: `+${n}`, contactType: 'sales', areaServed: 'IN' })),
    ...(business.whatsapp ? [{ '@type': 'ContactPoint', telephone: `+${business.whatsapp}`, contactType: 'customer service', contactOption: 'WhatsApp', areaServed: 'IN' }] : []),
  ]
  if (business.email) store.email = business.email
  const sameAs = [...Object.values(business.social), `https://maps.google.com/?cid=${business.mapsCid}`].filter(Boolean)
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
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: business.name,
    alternateName: ['SK Jain and Sons', 'S K Jain And Sons Amritsar', 'S.K. Jain & Sons'],
    url: business.siteUrl,
    inLanguage: 'en-IN',
  }
  return [store, faq, website]
}
