import { ArrowUpRight } from 'lucide-react'
import { business, collections, materials, whatsappLink } from '@/business'
import { InstagramIcon, SectionHeading, Stitch } from './shared'

type Range = (typeof collections)[number] | (typeof materials)[number]

/** Phulkari thread colours, one per row */
const THREADS = ['#c41d63', '#f2b100', '#17693f', '#e0601b', '#3b3f8f', '#9c1d3a', '#5e1a12', '#b8860b']

function RangeRow({ c, i }: { c: Range; i: number }) {
  const link = whatsappLink(`Hello S K Jain & Sons, please share your latest ${c.name} designs.`)
  return (
    <article id={c.slug} className="grid grid-cols-[4.5rem_1fr] gap-4 rounded-md py-5 transition-colors hover:bg-cotton/70 sm:grid-cols-[5.5rem_1fr] sm:gap-5">
        <div className="darn aspect-square rounded-sm" style={{ ['--swatch' as string]: THREADS[i % THREADS.length] }} aria-hidden="true" />
        <div>
          <h4 className="text-[1.65rem] text-madder">
            {c.name} <span lang="pa" className="ml-1 font-pa text-lg font-semibold text-rani">{c.pa}</span>
          </h4>
          <p className="mt-1 text-ink/80">{c.blurb}</p>
          <p className="mt-1 text-sm text-muted-foreground">{c.items.join(', ')}</p>
          {link && (
            <a href={link} target="_blank" rel="noopener" className="mt-1 inline-flex min-h-11 items-center gap-1 font-semibold text-tota underline decoration-2 underline-offset-4 hover:text-madder">
              Ask about {c.name.toLowerCase()} <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
    </article>
  )
}

function Group({ title, ranges, offset = 0, aside }: { title: string; ranges: Range[]; offset?: number; aside?: React.ReactNode }) {
  return (
    <div className="mt-12 first:mt-0">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h3 className="text-3xl text-madder md:text-4xl">{title}</h3>
        {aside}
      </div>
      <Stitch className="mt-3 text-pat" />
      <div className="grid gap-x-10 divide-y divide-border md:grid-cols-2 md:divide-y-0">
        {ranges.map((c, i) => <RangeRow key={c.slug} c={c} i={i + offset} />)}
      </div>
    </div>
  )
}

export default function Collections() {
  return (
    <section id="collections" className="py-16 md:py-24" aria-labelledby="collections-title">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="collections-title"
          title="What we sell"
          intro="Two ranges under one roof: clothes we make, and everything you need to embroider them. Message us for photos of what’s in stock today."
        />
        <Group title="Ethnic wear" ranges={collections} />
        <div id="embroidery-material">
          <Group
            title="Laces and embroidery material"
            ranges={materials}
            offset={3}
            aside={
              business.social.instagramLaces && (
                <a href={business.social.instagramLaces} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 font-semibold text-rani hover:underline">
                  <InstagramIcon className="size-5" /> Latest stock on @namah_asr
                </a>
              )
            }
          />
        </div>
      </div>
    </section>
  )
}
