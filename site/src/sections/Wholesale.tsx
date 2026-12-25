import { MessageSquareText, Images, PackageCheck, Store } from 'lucide-react'
import CountUp from '@/components/CountUp'
import type { CSSProperties } from 'react'
import SewnLine, { useSeen } from '@/components/SewnLine'
import { business, allRanges } from '@/business'
import { SectionHeading, WhatsAppButton } from './shared'

const steps = [
  { icon: MessageSquareText, title: 'Tell us what you need', text: 'Send the styles, fabrics, laces or threads, colours and quantity on WhatsApp — or just walk into the shop.' },
  { icon: Images, title: 'See current designs', text: 'We share photos of what’s in stock and what can be made for you.' },
  { icon: PackageCheck, title: 'Confirm your order', text: 'Agree the price and quantity directly with the maker — no middlemen.' },
  { icon: Store, title: 'Pick up or arrange delivery', text: 'Collect from Katra Ahluwalia or talk to us about getting it to you.' },
]

const openDays = business.hours.filter((h) => h.open).length

export default function Wholesale() {
  const { ref, state } = useSeen<HTMLDivElement>()
  return (
    <section id="wholesale" className="on-dark phulkari relative overflow-hidden py-14 text-cream sm:py-20 md:py-28" aria-labelledby="wholesale-title">
      <div className="absolute inset-0 bg-gradient-to-b from-maroon-deep/95 via-maroon-deep/90 to-maroon-deep/95" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          light
          id="wholesale-title"
          eyebrow="For shopkeepers & resellers"
          title="Buy wholesale, direct from the manufacturer"
          intro="We make what we sell. That means fresh designs, steady supply and prices that make sense for your shop."
        />

        <dl className="mx-auto mb-14 grid max-w-3xl grid-cols-3 gap-2 sm:gap-4 text-center">
          {[
            { n: allRanges.length, label: 'product ranges' },
            { n: openDays, label: 'days a week open' },
            { n: 0, label: 'middlemen', from: 9 },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-gold/25 bg-white/5 px-1.5 py-4 sm:px-4 backdrop-blur">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <CountUp to={s.n} from={s.from ?? 0} duration={1.6} className="block font-display text-4xl font-semibold text-gold md:text-5xl" />
                <span className="mt-1 block text-[11px] uppercase tracking-wide text-cream/70 sm:text-xs sm:tracking-widest">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>

        <SewnLine className="mb-4 hidden w-full [--sew:1.5s] md:block" />
        <div ref={ref} data-seen={state} className="grid gap-4 md:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} style={{ '--i': i } as CSSProperties} className="sewn-step rounded-2xl border p-6">
              <div className="mb-4 flex items-center justify-between">
                <s.icon className="size-7 text-gold" aria-hidden="true" />
                <span className="font-display text-3xl text-gold">{i + 1}</span>
              </div>
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-cream/75">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <WhatsAppButton label="Send a wholesale enquiry" message="Hello S K Jain & Sons, I'd like to place a wholesale enquiry. My shop / city: " />
          <a href="/wholesale" className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-gold hover:underline">What you can buy wholesale →</a>
        </div>
      </div>
    </section>
  )
}
