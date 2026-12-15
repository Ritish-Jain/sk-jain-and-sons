import { useEffect, useState, type FormEvent } from 'react'
import { Clock, Mail, MapPin, MessageCircle, Phone, Send, Star } from 'lucide-react'
import { allRanges, business, formatPhone, fullAddress, hoursLabel, mapEmbedSrc, telLink, whatsappLink, whatsappNumber } from '@/business'
import { CallButton, DirectionsButton, SectionHeading, WhatsAppButton } from './shared'
import { cn } from '@/lib/utils'
import { getLivePlace, type Hours } from '@/livePlace'

/** Opening hours: saved ones first, then Google's live hours (incl. holiday changes) once loaded. */
function useLiveHours() {
  const [live, setLive] = useState<{ hours: Hours; status: string } | null>(null)
  useEffect(() => {
    let on = true
    getLivePlace().then((d) => {
      const hours = d?.currentHours ?? d?.hours
      if (on && d && hours) setLive({ hours, status: d.status })
      else if (on && d) setLive({ hours: business.hours, status: d.status })
    })
    return () => { on = false }
  }, [])
  return { hours: live?.hours ?? business.hours, status: live?.status ?? 'OPERATIONAL' }
}

function useShopStatus(hours: Hours) {
  const [state, setState] = useState<{ open: boolean; today: string } | null>(null)
  useEffect(() => {
    const tick = () => {
      const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'long', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date())
      const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
      const today = get('weekday')
      const now = `${get('hour')}:${get('minute')}`
      const h = hours.find((d) => d.day === today)
      setState({ today, open: !!(h?.open && h.close && now >= h.open && now < h.close) })
    }
    tick()
    const id = setInterval(tick, 60_000)
    return () => clearInterval(id)
  }, [hours])
  return state
}

function EnquiryForm() {
  const [name, setName] = useState('')
  const [interest, setInterest] = useState('Punjabi Suits')
  const [type, setType] = useState('Wholesale')
  const [note, setNote] = useState('')
  if (!whatsappNumber) return null

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const who = name.trim()
    const details = note.trim()
    if (!who) return
    const msg = `Hello S K Jain & Sons,\nName: ${who}\nEnquiry: ${type}\nInterested in: ${interest}${details ? `\nDetails: ${details}` : ''}`
    window.open(whatsappLink(msg), '_blank', 'noopener')
  }
  const field = 'mt-1 w-full rounded-xl border border-border bg-cream/50 px-4 py-3 text-base outline-none focus:border-gold focus:ring-2 focus:ring-gold/30'
  return (
    <form onSubmit={submit} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
      <h3 className="text-2xl font-semibold text-maroon-deep">Quick enquiry</h3>
      <p className="mt-1 text-sm text-muted-foreground">Fill this in and it opens WhatsApp with your message ready to send.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium sm:col-span-2">Your name
          <input required pattern=".*\S.*" title="Please enter your name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
        </label>
        <label className="text-sm font-medium">I am looking for
          <select value={interest} onChange={(e) => setInterest(e.target.value)} className={field}>
            {allRanges.map((o) => <option key={o.slug}>{o.name}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">Enquiry type
          <select value={type} onChange={(e) => setType(e.target.value)} className={field}>
            <option>Wholesale</option><option>Personal shopping</option>
          </select>
        </label>
        <label className="text-sm font-medium sm:col-span-2">Details (quantity, colours, budget…)
          <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} className={field} />
        </label>
      </div>
      <button type="submit" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-semibold text-white hover:brightness-110">
        <Send className="size-4" aria-hidden="true" /> Send on WhatsApp
      </button>
    </form>
  )
}

export default function Visit() {
  const { hours, status: googleStatus } = useLiveHours()
  const closedOnGoogle = googleStatus === 'CLOSED_TEMPORARILY' || googleStatus === 'CLOSED_PERMANENTLY'
  const shop = useShopStatus(hours)
  const status = shop && closedOnGoogle ? { ...shop, open: false } : shop
  return (
    <section id="visit" className="py-20 md:py-28" aria-labelledby="visit-title">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading id="visit-title" eyebrow="Visit us" title="Find us near the Golden Temple" intro={`${business.address.landmark} — ${business.landmarks}.`} />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
              <address className="not-italic">
                <p className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-rani" aria-hidden="true" />
                  <span><strong className="block text-maroon-deep">{business.name}</strong>{fullAddress}</span></p>
                {telLink && (
                  <p className="mt-3 flex gap-3"><Phone className="size-5 shrink-0 text-rani" aria-hidden="true" />
                    <span>
                      <a href={telLink} className="hover:underline">{formatPhone(business.phone)}</a>
                      {business.phone2 && <> · <a href={`tel:+${business.phone2}`} className="hover:underline">{formatPhone(business.phone2)}</a></>}
                    </span>
                  </p>
                )}
                {whatsappNumber && (
                  <p className="mt-3 flex gap-3"><MessageCircle className="size-5 shrink-0 text-whatsapp" aria-hidden="true" />
                    <a href={whatsappLink()} target="_blank" rel="noopener" className="hover:underline">WhatsApp {formatPhone(whatsappNumber)}</a>
                  </p>
                )}
                <p className="mt-3 pl-8 text-sm text-muted-foreground">Plus code: {business.plusCode}</p>
                {business.email && <p className="mt-3 flex gap-3"><Mail className="size-5 shrink-0 text-rani" aria-hidden="true" /><a href={`mailto:${business.email}`} className="hover:underline">{business.email}</a></p>}
              </address>

              <ul className="mt-5 flex flex-wrap gap-2">
                {business.attributes.map((a) => <li key={a} className="rounded-full bg-sand px-3 py-1 text-xs font-medium text-ink/80">✓ {a}</li>)}
              </ul>

              <div className="mt-6 flex items-center gap-2">
                <Clock className="size-5 text-rani" aria-hidden="true" />
                <h3 className="font-sans text-base font-semibold tracking-normal">Opening hours</h3>
                {status && (
                  <span className={cn('ml-auto rounded-full px-3 py-1 text-xs font-semibold', status.open ? 'bg-whatsapp/10 text-[#0f5f30]' : 'bg-maroon/10 text-maroon')}>
                    {status.open ? '● Open now' : '● Closed now'}
                  </span>
                )}
              </div>
              {closedOnGoogle && (
                <p className="mt-3 rounded-xl bg-maroon/10 px-4 py-3 text-sm font-semibold text-maroon">
                  Google shows the shop as {googleStatus === 'CLOSED_TEMPORARILY' ? 'temporarily closed' : 'closed'}. Please call or WhatsApp before visiting.
                </p>
              )}
              <table className="mt-3 w-full text-sm">
                <tbody>
                  {hours.map((h) => (
                    <tr key={h.day} className={cn('border-b border-border/60 last:border-0', status?.today === h.day && 'font-semibold text-maroon')}>
                      <th scope="row" className="py-2 text-left font-normal">{h.day}</th>
                      <td className="py-2 text-right">{hoursLabel(h)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="mt-6 flex flex-wrap gap-3">
                <DirectionsButton />
                <CallButton />
                <WhatsAppButton label="WhatsApp" />
              </div>
              {business.reviewUrl && (
                <a href={business.reviewUrl} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-rani hover:underline">
                  <Star className="size-4 fill-gold text-gold" aria-hidden="true" /> Bought from us? Leave a Google review
                </a>
              )}
            </div>
            <EnquiryForm />
          </div>

          <div className="min-h-[360px] overflow-hidden rounded-2xl border border-border shadow-sm lg:min-h-full">
            <iframe
              title={`Map showing ${business.name}, Katra Ahluwalia, Amritsar`}
              src={mapEmbedSrc}
              className="h-full min-h-[360px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
