/**
 * Dedicated pages for the shop's main ranges. One page per core service is the strongest
 * on-site local ranking signal, and each page here targets what people actually search
 * (phulkari dupatta / fulkari, Punjabi suits wholesale, laces and zari in Amritsar).
 *
 * Every fact here must stay true and match src/business.ts and the Google Business
 * Profile. No prices, minimum orders or claims the shop hasn't confirmed.
 */

export type ServiceSection = { heading: string; body: string[]; list?: string[]; links?: { href: string; label: string }[] }

export type ServicePage = {
  slug: string
  /** <title>, under ~65 characters */
  title: string
  /** meta description, under ~160 characters */
  description: string
  /** short name for breadcrumbs */
  name: string
  /** descriptive anchor text used when other pages link here */
  linkText: string
  eyebrow: string
  h1: string
  intro: string
  /** range slugs from business.ts shown as cards */
  ranges: string[]
  sections: ServiceSection[]
  faqs: { q: string; a: string }[]
  whatsapp: string
  /** schema.org Service type */
  serviceType: string
}

export const servicePages: ServicePage[] = [
  {
    slug: 'phulkari',
    name: 'Phulkari',
    linkText: 'Phulkari dupattas & suits',
    title: 'Phulkari Dupattas & Suits in Amritsar | S K Jain & Sons',
    description: 'Phulkari (fulkari) dupattas and phulkari suits near the Golden Temple, Amritsar. Retail and wholesale, open daily 5:30 AM to 11:30 PM in Katra Ahluwalia.',
    eyebrow: 'Phulkari · ਫੁਲਕਾਰੀ',
    h1: 'Phulkari dupattas and suits in Amritsar',
    intro: 'Phulkari is the bright, flower-like embroidery Punjab is known for. At S K Jain & Sons in Katra Ahluwalia we sell phulkari dupattas and phulkari suits, a short walk from the Golden Temple, so you can see the colours in person before you buy.',
    ranges: ['phulkari', 'dupattas', 'punjabi-suits', 'embroidery-thread'],
    sections: [
      {
        heading: 'Phulkari dupattas',
        body: [
          'A phulkari dupatta is the easiest way to bring Amritsar home. It brightens a plain suit for a wedding, a festival or a family function, and makes a gift that people remember.',
          'Tell us the colour of your suit on WhatsApp and we will share phulkari dupattas that go with it.',
        ],
      },
      {
        heading: 'Phulkari suits',
        body: [
          'We also keep suits with phulkari embroidery. If you prefer a plain suit with a phulkari dupatta, we sell readymade and unstitched Punjabi suits too, so you can match both in one visit.',
        ],
        links: [{ href: '/#punjabi-suits', label: 'See our Punjabi suits' }],
      },
      {
        heading: 'Phulkari or fulkari?',
        body: [
          'Both spellings mean the same embroidery. Phulkari comes from phul (flower) and kari (work). However you spell it, this is the shop to ask.',
        ],
      },
      {
        heading: 'Phulkari threads for your own work',
        body: [
          'Doing phulkari embroidery yourself, or running a boutique? We sell embroidery threads in every shade, including the phulkari threads used for this work.',
        ],
        links: [{ href: '/laces-and-zari', label: 'Laces, zari and embroidery threads' }],
      },
      {
        heading: 'Buying phulkari for your shop',
        body: [
          'We are manufacturers and sell both retail and wholesale, from a single dupatta to stock for your shop.',
        ],
        links: [{ href: '/wholesale', label: 'How wholesale works' }],
      },
    ],
    faqs: [
      { q: 'Do you sell phulkari dupattas in Amritsar?', a: 'Yes. S K Jain & Sons sells phulkari dupattas and phulkari suits at our shop in Katra Ahluwalia, a short walk from the Golden Temple. We are open every day from 5:30 AM to 11:30 PM.' },
      { q: 'Is fulkari the same as phulkari?', a: 'Yes. Fulkari and phulkari are two spellings of the same Punjabi embroidery.' },
      { q: 'Can I buy phulkari dupattas in wholesale?', a: 'Yes. We sell retail and wholesale. Send the designs, colours and quantity you need on WhatsApp, or visit the shop.' },
      { q: 'Do you sell phulkari embroidery threads?', a: 'Yes. We stock embroidery threads in every shade, including phulkari threads, in retail and wholesale quantities.' },
      { q: 'Can I see phulkari designs before visiting?', a: 'Yes. Message us on WhatsApp with what you are looking for and we will share current designs.' },
    ],
    whatsapp: 'Hello S K Jain & Sons, please share your latest phulkari dupatta and suit designs.',
    serviceType: 'Phulkari dupattas and suits',
  },
  {
    slug: 'wholesale',
    name: 'Wholesale',
    linkText: 'Punjabi suits wholesale',
    title: 'Punjabi Suits Wholesale in Amritsar | S K Jain & Sons',
    description: 'Wholesale Punjabi suits, phulkari, kurtis, dupattas, laces and zari direct from the manufacturer in Katra Ahluwalia, Amritsar. Pick-up or delivery.',
    eyebrow: 'For shopkeepers, boutiques & resellers',
    h1: 'Punjabi suits wholesale in Amritsar, direct from the manufacturer',
    intro: 'S K Jain & Sons are manufacturers, wholesalers and suppliers of women’s ethnic wear and embroidery material in Katra Ahluwalia, near the Golden Temple. Because we make what we sell, you deal directly with the maker, from a single suit to stock for your shop.',
    ranges: ['punjabi-suits', 'phulkari', 'kurtis', 'woolen-suits', 'laces', 'zari-thread'],
    sections: [
      {
        heading: 'What you can buy wholesale',
        body: ['Both of our ranges are available in wholesale quantities:'],
        list: [
          'Readymade and unstitched Punjabi suits, including Patiala and churidar suits',
          'Phulkari suits and phulkari dupattas',
          'Kurtis, palazzo suits and kurti-pant sets',
          'Anarkali and designer suits',
          'Woolen suits for winter',
          'Dupattas and dress material',
          'Laces and borders, zari and embroidery threads, beads and tilla',
        ],
      },
      {
        heading: 'Who buys from us',
        body: [
          'Shopkeepers and resellers who stock Punjabi suits and dupattas, boutiques who need suits, laces and threads for their own designs, and tailors who need embroidery material.',
        ],
      },
      {
        heading: 'How a wholesale order works',
        body: [],
        list: [
          'Tell us what you need: styles, fabrics, laces or threads, colours and quantity. Send it on WhatsApp or walk into the shop.',
          'We share photos of what is in stock and what can be made for you.',
          'Agree the price and quantity directly with us, with no middlemen.',
          'Collect from Katra Ahluwalia, or talk to us about delivery.',
        ],
      },
      {
        heading: 'Visit the shop',
        body: [
          'The shop is at Jalebi Wala Chowk in Katra Ahluwalia, near Kulwant Kulcha Wala, and is open every day from 5:30 AM to 11:30 PM, so you can come early or late around your own shop hours.',
        ],
        links: [{ href: '/phulkari', label: 'Phulkari dupattas and suits' }, { href: '/laces-and-zari', label: 'Laces and embroidery material' }],
      },
    ],
    faqs: [
      { q: 'Do you sell Punjabi suits wholesale?', a: 'Yes. We are manufacturers, wholesalers and suppliers of women’s ethnic wear, and sell both retail and wholesale from our shop in Katra Ahluwalia, Amritsar.' },
      { q: 'How do I get wholesale rates?', a: 'Send your requirement on WhatsApp with the styles, colours and quantity you need, or visit the shop. We confirm the price and quantity with you directly.' },
      { q: 'Do you deliver wholesale orders?', a: 'In-store pick-up and delivery are both available. Talk to us about getting your order to you.' },
      { q: 'Do you sell laces and embroidery material in bulk?', a: 'Yes. Laces, borders, zari and embroidery threads, beads and tilla are available in retail and wholesale quantities.' },
    ],
    whatsapp: "Hello S K Jain & Sons, I'd like to place a wholesale enquiry. My shop / city: ",
    serviceType: 'Wholesale women’s ethnic wear',
  },
  {
    slug: 'laces-and-zari',
    name: 'Laces & zari',
    linkText: 'Laces, zari & embroidery threads',
    title: 'Laces, Zari & Embroidery Threads in Amritsar | S K Jain & Sons',
    description: 'Laces and borders, gold and silver zari, embroidery and phulkari threads, beads and tilla near the Golden Temple, Amritsar. Retail and wholesale.',
    eyebrow: 'For boutiques, tailors & home embroidery',
    h1: 'Laces, zari and embroidery material in Amritsar',
    intro: 'Alongside our ethnic wear, S K Jain & Sons stocks the material that goes into it: laces and borders, zari threads, embroidery threads, beads and tilla. Boutiques, tailors and people doing their own embroidery buy from our shop in Katra Ahluwalia, in retail and wholesale quantities.',
    ranges: ['laces', 'zari-thread', 'embroidery-thread', 'beads-tilla'],
    sections: [
      {
        heading: 'Laces and borders',
        body: ['All types of laces and borders for suits, dupattas and lehengas, including fancy laces and zari lace.'],
      },
      {
        heading: 'Zari threads',
        body: ['Gold, silver and coloured zari threads for hand and machine work.'],
      },
      {
        heading: 'Embroidery and phulkari threads',
        body: ['Embroidery threads in every shade, including the silk-look floss used for phulkari.'],
        links: [{ href: '/phulkari', label: 'Phulkari dupattas and suits' }],
      },
      {
        heading: 'Beads, tilla, sequins and stones',
        body: ['Beads, tilla, sequins, stones and the rest of the material your embroidery work needs.'],
      },
      {
        heading: 'Check shades before you come',
        body: [
          'Shades are easier to match in person, but if you are coming from further away, send us a photo of your fabric on WhatsApp and we will tell you what we have. Our latest stock is also on Instagram.',
        ],
        links: [{ href: '/wholesale', label: 'Buying in bulk? How wholesale works' }],
      },
    ],
    faqs: [
      { q: 'Where can I buy laces and zari in Amritsar?', a: 'S K Jain & Sons in Katra Ahluwalia, near the Golden Temple, sells laces and borders, zari threads, embroidery threads, beads and tilla. We are open every day from 5:30 AM to 11:30 PM.' },
      { q: 'Do you have gold and silver zari thread?', a: 'Yes. We stock gold, silver and coloured zari threads for hand and machine work.' },
      { q: 'Can boutiques and tailors buy embroidery material in bulk?', a: 'Yes. All our laces, threads and embroidery material are available in retail and wholesale quantities.' },
      { q: 'How can I check shades before coming to the shop?', a: 'Send us a photo of your fabric on WhatsApp and we will share matching laces and threads. You can also see our latest stock on Instagram @swag_nal_style.' },
    ],
    whatsapp: 'Hello S K Jain & Sons, I am looking for laces / zari / embroidery threads. Shade and quantity: ',
    serviceType: 'Laces, zari and embroidery material',
  },
]

export const servicePageFor = (slug: string) => servicePages.find((p) => p.slug === slug)
