import { useEffect, useState } from 'react'
import { allRanges, business, formatPhone, fullAddress, hoursSummary, whatsappLink, whatsappNumber } from '@/business'
import { Logo } from './shared'

declare const __BUILD_YEAR__: number
const BUILD_YEAR = __BUILD_YEAR__

/** Same value on server and first client render (no hydration mismatch), then the real current year. */
function useYear() {
  const [year, setYear] = useState(BUILD_YEAR)
  useEffect(() => setYear(new Date().getFullYear()), [])
  return year
}

export default function Footer() {
  const year = useYear()
  const labels: Record<string, string> = { instagram: 'Instagram', instagramLaces: 'Instagram (laces)', facebook: 'Facebook', youtube: 'YouTube' }
  const social = Object.entries(business.social).filter(([, v]) => v)
  return (
    <footer className="bg-madder-deep pb-28 pt-16 text-white/80 lg:pb-10">
      <div className="stitch mx-auto mb-12 max-w-6xl text-pat/60" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-3 md:px-6">
        <div>
          <Logo light />
          <p className="mt-4 text-sm">{business.description}</p>
        </div>
        <div>
          <h2 className="text-2xl text-pat">What we sell</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {allRanges.map((c) => <li key={c.slug}><a href={`#${c.slug}`} className="hover:text-white">{c.name}</a></li>)}
          </ul>
        </div>
        <div className="text-sm">
          <h2 className="text-2xl text-pat">The shop</h2>
          <p className="mt-4">{fullAddress}</p>
          <p className="mt-2">{hoursSummary()}</p>
          {business.phone && (
            <p className="mt-2">
              Call: <a href={`tel:+${business.phone}`} className="hover:text-white">{formatPhone(business.phone)}</a>
              {business.phone2 && <> · <a href={`tel:+${business.phone2}`} className="hover:text-white">{formatPhone(business.phone2)}</a></>}
            </p>
          )}
          {whatsappNumber && <p className="mt-1">WhatsApp: <a href={whatsappLink()} target="_blank" rel="noopener" className="hover:text-white">{formatPhone(whatsappNumber)}</a></p>}
          {social.length > 0 && (
            <p className="mt-4 flex flex-wrap gap-x-4">{social.map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center hover:text-white">{labels[k] ?? k}</a>)}</p>
          )}
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl border-t border-white/15 px-4 pt-6 text-xs text-white/70 md:px-6">
        © {year} {business.name}, Amritsar. Manufacturer and wholesaler of Punjabi suits, phulkari, kurtis, dupattas, laces, zari and embroidery material.
      </p>
    </footer>
  )
}
