import { ArrowUpRight } from 'lucide-react'
import SpotlightCard from '@/components/SpotlightCard'
import Phulkari from '@/components/Phulkari'
import FadeContent from '@/components/FadeContent'
import { business, collections, materials, whatsappLink } from '@/business'
import { InstagramIcon, SectionHeading } from './shared'

type Range = (typeof collections)[number] | (typeof materials)[number]

function RangeCard({ c, i }: { c: Range; i: number }) {
  const link = whatsappLink(`Hello S K Jain & Sons, please share your latest ${c.name} designs.`)
  return (
    <SpotlightCard theme="light" spotlightColor="rgba(232, 163, 61, 0.28)" className="!rounded-2xl !border-border !bg-white !p-0">
      <article id={c.slug} className="flex h-full sm:flex-col">
        <div className={`relative w-28 shrink-0 overflow-hidden rounded-l-2xl sm:h-32 sm:w-auto sm:rounded-bl-none sm:rounded-t-2xl bg-gradient-to-br ${c.tone}`}>
          <Phulkari pattern={i + 1} cell={8} duration={1300} className="absolute inset-0 size-full" />
          <span lang="pa" className="absolute bottom-2 left-2 rounded-md bg-maroon-deep px-2 py-1 font-pa text-sm sm:bottom-3 sm:left-3 sm:px-2.5 sm:text-lg leading-snug text-cream">{c.pa}</span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col px-4 pb-1.5 pt-4 sm:p-5">
          <h4 className="font-display text-lg font-semibold leading-snug sm:text-xl text-maroon-deep">{c.name}</h4>
          <p className="mt-1 text-sm sm:mt-2 text-muted-foreground">{c.blurb}</p>
          <ul className="mt-4 hidden flex-wrap gap-1.5 sm:flex">
            {c.items.map((i) => (
              <li key={i} className="rounded-full bg-sand px-2.5 py-1 text-xs text-ink/80">{i}</li>
            ))}
          </ul>
          {c.slug === 'phulkari' && (
            <a href="/phulkari" className="mt-auto inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-maroon hover:underline sm:pt-3">
              More about phulkari <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
          {link && (
            <a href={link} target="_blank" rel="noopener" className={`${c.slug === 'phulkari' ? '' : 'mt-auto '}inline-flex min-h-11 items-center gap-1 text-sm sm:pt-3 font-semibold text-rani hover:underline`}>
              Ask on WhatsApp <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </article>
    </SpotlightCard>
  )
}

export default function Collections() {
  return (
    <section id="collections" className="py-14 sm:py-20 md:py-28" aria-labelledby="collections-title">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="collections-title"
          eyebrow="What we sell"
          title="Ethnic wear, and everything to embroider it"
          intro="Two ranges under one roof near the Golden Temple. Ask on WhatsApp for the latest designs and stock."
        />

        <h3 className="mb-5 flex items-center gap-3 font-display text-2xl font-semibold text-maroon">
          <span className="size-2.5 rotate-45 bg-gold" aria-hidden="true" /> Ethnic wear
        </h3>
        <FadeContent stagger={0.08} duration={700} className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {collections.map((c, i) => <RangeCard key={c.slug} c={c} i={i} />)}
        </FadeContent>

        <div id="embroidery-material" className="mb-5 mt-16 flex flex-wrap items-end justify-between gap-3">
          <h3 className="flex items-center gap-3 font-display text-2xl font-semibold text-maroon">
            <span className="size-2.5 rotate-45 bg-gold" aria-hidden="true" /> Laces &amp; embroidery material
          </h3>
          <div className="flex flex-wrap gap-x-6">
          <a href="/laces-and-zari" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-maroon hover:underline">
            Laces, zari &amp; threads in detail <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          {business.social.instagram && (
            <a href={business.social.instagram} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-rani hover:underline">
              <InstagramIcon className="size-4" /> See latest stock on @swag_nal_style
            </a>
          )}
          </div>
        </div>
        <FadeContent stagger={0.08} duration={700} className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {materials.map((c, i) => <RangeCard key={c.slug} c={c} i={i + collections.length} />)}
        </FadeContent>
      </div>
    </section>
  )
}
