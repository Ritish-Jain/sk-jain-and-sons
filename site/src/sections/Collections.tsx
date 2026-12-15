import { ArrowUpRight } from 'lucide-react'
import SpotlightCard from '@/components/SpotlightCard'
import FadeContent from '@/components/FadeContent'
import { collections, whatsappLink } from '@/business'
import { SectionHeading } from './shared'

export default function Collections() {
  return (
    <section id="collections" className="py-20 md:py-28" aria-labelledby="collections-title">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="collections-title"
          eyebrow="Our collections"
          title="Everything a Punjabi wardrobe needs"
          intro="Made in Amritsar and sold from our shop near the Golden Temple. Ask on WhatsApp for the latest designs in any collection."
        />
        <FadeContent stagger={0.08} blur duration={700} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((c) => {
            const link = whatsappLink(`Hello S K Jain & Sons, please share your latest ${c.name} designs.`)
            return (
              <SpotlightCard key={c.slug} theme="light" spotlightColor="rgba(232, 163, 61, 0.28)" className="!rounded-2xl !border-border !bg-white !p-0">
                <article id={c.slug} className="flex h-full flex-col">
                  <div className={`phulkari relative h-28 overflow-hidden rounded-t-2xl bg-gradient-to-br ${c.tone}`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${c.tone} opacity-80`} />
                    <span lang="pa" className="absolute bottom-3 left-4 font-pa text-xl text-cream/95">{c.pa}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-xl font-semibold text-maroon-deep">{c.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{c.blurb}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {c.items.map((i) => (
                        <li key={i} className="rounded-full bg-sand px-2.5 py-1 text-xs text-ink/80">{i}</li>
                      ))}
                    </ul>
                    {link && (
                      <a href={link} target="_blank" rel="noopener" className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-rani hover:underline">
                        See designs <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </SpotlightCard>
            )
          })}
        </FadeContent>
      </div>
    </section>
  )
}
