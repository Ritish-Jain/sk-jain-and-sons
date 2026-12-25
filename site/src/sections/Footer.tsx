import { useEffect, useState } from 'react'
import { allRanges, business, formatPhone, fullAddress, hoursSummary, whatsappLink, whatsappNumber } from '@/business'
import { servicePages } from '@/servicePages'
import { Logo } from './shared'

declare const __BUILD_YEAR__: number
const BUILD_YEAR = __BUILD_YEAR__

/** Same value on server and first client render (no hydration mismatch), then the real current year. */
function useYear() {
  const [year, setYear] = useState(BUILD_YEAR)
  useEffect(() => setYear(new Date().getFullYear()), [])
  return year
}

export default function Footer({ home = true }: { home?: boolean }) {
  const base = home ? '' : '/'
  const year = useYear()
  const labels: Record<string, string> = { instagram: 'Instagram', facebook: 'Facebook', youtube: 'YouTube' }
  const social = Object.entries(business.social).filter(([, v]) => v)
  return (
    <footer className="on-dark bg-maroon-deep pb-28 pt-16 text-cream/80 lg:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-3 md:px-6">
        <div>
          <Logo light href={home ? '#top' : '/'} />
          <p className="mt-4 text-sm">{business.description}</p>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-gold">What we sell</h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 text-sm">
            {allRanges.map((c) => <li key={c.slug}><a href={`${base}#${c.slug}`} className="flex min-h-11 items-center hover:text-cream md:min-h-8">{c.name}</a></li>)}
          </ul>
          <h2 className="mt-6 font-sans text-sm font-semibold uppercase tracking-widest text-gold">More about</h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 text-sm">
            {servicePages.map((p) => <li key={p.slug}><a href={`/${p.slug}`} className="flex min-h-11 items-center hover:text-cream md:min-h-8">{p.linkText}</a></li>)}
          </ul>
        </div>
        <div className="text-sm">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-gold">Shop</h2>
          <p className="mt-4">{fullAddress}</p>
          <p className="mt-2">{hoursSummary()}</p>
          {business.phone && (
            <p className="mt-2">
              Call: <a href={`tel:+${business.phone}`} className="inline-block whitespace-nowrap py-2 hover:text-cream">{formatPhone(business.phone)}</a>
              {business.phone2 && <> · <a href={`tel:+${business.phone2}`} className="inline-block whitespace-nowrap py-2 hover:text-cream">{formatPhone(business.phone2)}</a></>}
            </p>
          )}
          {whatsappNumber && <p>WhatsApp: <a href={whatsappLink()} target="_blank" rel="noopener" className="inline-block whitespace-nowrap py-2 hover:text-cream">{formatPhone(whatsappNumber)}</a></p>}
          {social.length > 0 && (
            <p className="mt-1 flex gap-4">{social.map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center hover:text-cream">{labels[k] ?? k}</a>)}</p>
          )}
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl border-t border-cream/10 px-4 pt-6 text-xs text-cream/65 md:px-6">
        © {year} {business.name}, Amritsar. Punjabi suits, phulkari, kurtis, dupattas, laces, zari &amp; embroidery material — manufacturer and wholesaler.
      </p>
    </footer>
  )
}
