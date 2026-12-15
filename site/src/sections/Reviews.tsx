import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { business } from '@/business'
import { SectionHeading } from './shared'
import ReviewHelper from './ReviewHelper'
import { getLivePlace } from '@/livePlace'

function Stars({ className = 'size-4', count = 5 }: { className?: string; count?: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => <Star key={i} aria-hidden="true" className={`${className} ${i < count ? 'fill-gold text-gold' : 'fill-sand text-sand'}`} />)}
    </span>
  )
}

export type Review = { author: string; text: string; rating?: number; when?: string; authorUrl?: string }

function shuffle<T>(items: T[]) {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Starts with the reviews saved in business.ts (also what the pre-rendered HTML shows),
 * then loads the latest ones live from Google via /api/place and shuffles them,
 * so new reviews appear on their own and every visit shows a different order.
 */
function useReviews() {
  const [state, setState] = useState({ rating: business.rating.value, count: business.rating.count, reviews: business.reviews as Review[] })
  useEffect(() => {
    let live = true
    setState((s) => ({ ...s, reviews: shuffle(s.reviews) }))
    getLivePlace().then((d) => {
        if (!live || !d?.reviews?.length) return
        const seen = new Set(d.reviews.map((r) => r.author.toLowerCase()))
        const merged = [...d.reviews, ...business.reviews.filter((r) => !seen.has(r.author.toLowerCase()))]
        setState({ rating: d.rating ?? business.rating.value, count: d.count ?? business.rating.count, reviews: shuffle(merged) })
      })
    return () => { live = false }
  }, [])
  return state
}

export default function Reviews() {
  const { rating, count, reviews: list } = useReviews()
  const track = useRef<HTMLDivElement>(null)
  // after a shuffle, start from the first card again
  useEffect(() => {
    if (track.current) track.current.scrollLeft = 0
  }, [list])
  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    const step = (card?.offsetWidth ?? el.clientWidth) + 16
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    const atStart = el.scrollLeft <= 4
    // wrap around at either end
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: 'smooth' })
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' })
    else el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }
  if (!business.reviews.length) return null
  const arrow = 'grid size-11 place-items-center rounded-full border border-maroon/25 bg-white text-maroon transition hover:bg-sand'
  return (
    <section id="reviews" className="py-20 md:py-28" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="reviews-title"
          eyebrow="Google reviews"
          title={`Rated ${rating.toFixed(1)} by our customers`}
          intro={`${count} reviews on Google. Here’s what shoppers say about our collection and service.`}
        />
        <div
          ref={track}
          role="region"
          aria-label="Customer reviews from Google"
          tabIndex={0}
          className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto scroll-smooth px-4 pb-4 [scrollbar-width:thin] md:mx-0 md:scroll-px-0 md:px-0"
        >
          {list.map((r) => (
            <figure key={r.author} className="flex w-[85%] shrink-0 snap-start flex-col rounded-2xl border border-border bg-white p-6 shadow-sm sm:w-[60%] lg:w-[40%]">
              <Stars count={r.rating ?? 5} />
              <blockquote className="mt-4 flex-1 text-ink/85">“{r.text}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 text-sm">
                <span className="grid size-9 place-items-center rounded-full bg-maroon font-semibold text-cream">{r.author[0]}</span>
                <span>
                  <strong className="block text-maroon-deep">
                    {r.authorUrl ? <a href={r.authorUrl} target="_blank" rel="noopener" className="hover:underline">{r.author}</a> : r.author}
                  </strong>
                  <span className="text-muted-foreground">{r.when ? `${r.when} on Google` : 'Google review'}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-4 flex justify-center gap-3">
          <button type="button" onClick={() => scroll(-1)} className={arrow} aria-label="Previous review"><ChevronLeft className="size-5" aria-hidden="true" /></button>
          <button type="button" onClick={() => scroll(1)} className={arrow} aria-label="Next review"><ChevronRight className="size-5" aria-hidden="true" /></button>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={business.reviewsUrl} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-maroon/25 bg-white px-5 py-3 text-sm font-semibold text-maroon hover:bg-sand">
            Read all {count} reviews on Google
          </a>
        </div>
        <div className="mt-12"><ReviewHelper /></div>
      </div>
    </section>
  )
}

export { Stars }
