import { useState } from 'react'
import { Clock, MapPin, Factory, Shuffle, Sparkles, Star } from 'lucide-react'
import BlurText from '@/components/BlurText'
import ShinyText from '@/components/ShinyText'
import CircularText from '@/components/CircularText'
import Phulkari from '@/components/Phulkari'
import { business, allRanges, hoursSummary } from '@/business'
import { CallButton, DirectionsButton, WhatsAppButton } from './shared'

export default function Hero() {
  const [pattern, setPattern] = useState(0)
  return (
    <section id="top" className="phulkari-soft relative overflow-hidden pt-24 md:pt-32 [@media(max-height:480px)]:pt-20" aria-labelledby="hero-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_0%,rgba(232,163,61,0.22),transparent_45%),radial-gradient(circle_at_0%_60%,rgba(194,24,91,0.10),transparent_40%)]" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 md:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24">
        <div>
          {business.announcement && (
            <a href="#woolen-suits" className="mb-4 flex w-fit items-center gap-2 rounded-full bg-maroon px-4 py-1.5 text-xs font-semibold text-cream shadow-md sm:text-sm">
              <Sparkles className="size-4 text-gold" aria-hidden="true" /> {business.announcement}
            </a>
          )}
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/60 px-3 py-1.5 text-xs sm:px-4 sm:text-sm backdrop-blur">
            <span lang="pa" className="shrink-0 whitespace-nowrap font-pa text-maroon">ਜੀ ਆਇਆਂ ਨੂੰ</span>
            <span className="h-3 w-px shrink-0 bg-gold/50" aria-hidden="true" />
            <ShinyText text="Manufacturer · Wholesaler · Supplier" color="#7a1f2b" shineColor="#e8a33d" speed={3} className="font-medium" />
          </p>

          <h1 id="hero-title" className="text-[2.6rem] font-semibold leading-[1.05] text-maroon-deep sm:text-6xl lg:text-7xl [@media(max-height:480px)]:text-4xl">
            <span className="sr-only">{business.name} — Punjabi suits, phulkari and kurtis wholesale in Amritsar. </span>
            <BlurText text="Amritsari ethnic wear," animateBy="words" delay={90} trigger="load" className="block" />
            <span className="block italic text-rani">
              <BlurText text="straight from the maker." animateBy="words" delay={90} trigger="load" />
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
            Punjabi suits, phulkari, kurtis, palazzo sets and dupattas — plus laces, zari, embroidery threads,
            beads and tilla. All from our shop in Katra Ahluwalia, a short walk from the Golden Temple.
            Wholesale buyers and shoppers both welcome.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton />
            {/* on phones these two are always in the bottom bar */}
            <CallButton className="hidden lg:inline-flex" />
            <DirectionsButton className="hidden lg:inline-flex" />
          </div>

          <a href={business.reviewsUrl} target="_blank" rel="noopener" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-ink/80 hover:text-maroon">
            <span className="inline-flex" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4 fill-gold text-gold" />)}</span>
            <strong className="text-maroon-deep">{business.rating.value.toFixed(1)}</strong> · {business.rating.count} Google reviews
          </a>
          <ul className="mt-3 grid gap-3 text-sm text-ink/80 sm:grid-cols-3">
            <li className="flex items-center gap-2"><MapPin className="size-4 text-rani" aria-hidden="true" /> Near Golden Temple</li>
            <li className="flex items-center gap-2"><Clock className="size-4 text-rani" aria-hidden="true" /> {hoursSummary().replace('Open every day, ', 'Daily ')}</li>
            <li className="flex items-center gap-2"><Factory className="size-4 text-rani" aria-hidden="true" /> Direct from manufacturer</li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#6b1722] shadow-2xl shadow-maroon/30 ring-1 ring-gold/40">
            <noscript><div className="phulkari absolute inset-0" /></noscript>
            <Phulkari pattern={pattern} needle className="absolute inset-0 size-full" />
            <button
              type="button"
              onClick={() => setPattern((p) => p + 1)}
              className="absolute right-4 top-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-cream px-4 text-sm font-semibold text-maroon shadow-lg transition hover:bg-white active:scale-95"
            >
              <Shuffle className="size-4" aria-hidden="true" /> Sew a new pattern
            </button>
            <div className="on-dark absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-deep from-75% to-transparent px-6 pb-6 pt-20 text-cream">
              <p className="font-pa text-sm text-gold-soft" lang="pa">ਫੁਲਕਾਰੀ · ਪੰਜਾਬੀ ਸੂਟ · ਜ਼ਰੀ · ਲੇਸ</p>
              <p className="mt-1 font-display text-2xl font-semibold">{allRanges.length} ranges under one roof</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[...allRanges.slice(0, 3), ...allRanges.slice(8, 11)].map((c) => (
                  <a key={c.slug} href={`#${c.slug}`} className="inline-flex min-h-9 items-center rounded-full bg-cream/15 px-3 text-xs backdrop-blur transition hover:bg-cream/25">{c.name}</a>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute -left-6 -top-6 hidden rounded-full bg-cream p-1 shadow-xl sm:block">
            <CircularText text="S K JAIN & SONS • AMRITSAR • " size={128} fontSize={11} fontWeight={700} color="#7a1f2b" spinDuration={22} onHover="slowDown">
              <span className="font-display text-xl font-bold text-rani">SKJ</span>
            </CircularText>
          </div>
        </div>
      </div>
    </section>
  )
}
