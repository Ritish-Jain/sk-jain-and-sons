import { Star } from 'lucide-react'
import FadeContent from '@/components/FadeContent'
import { business } from '@/business'
import { SectionHeading } from './shared'

function Stars({ className = 'size-4' }: { className?: string }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => <Star key={i} className={`${className} fill-gold text-gold`} />)}
    </span>
  )
}

export default function Reviews() {
  if (!business.reviews.length) return null
  return (
    <section id="reviews" className="py-20 md:py-28" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="reviews-title"
          eyebrow="Google reviews"
          title={`Rated ${business.rating.value.toFixed(1)} by our customers`}
          intro={`${business.rating.count} reviews on Google. Here’s what shoppers say about our collection and service.`}
        />
        <FadeContent stagger={0.1} className="grid gap-4 md:grid-cols-3">
          {business.reviews.map((r) => (
            <figure key={r.author} className="flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-sm">
              <Stars />
              <blockquote className="mt-4 flex-1 text-ink/85">“{r.text}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 text-sm">
                <span className="grid size-9 place-items-center rounded-full bg-maroon font-semibold text-cream">{r.author[0]}</span>
                <span><strong className="block text-maroon-deep">{r.author}</strong><span className="text-muted-foreground">Google review</span></span>
              </figcaption>
            </figure>
          ))}
        </FadeContent>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={business.reviewsUrl} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-maroon/25 bg-white px-5 py-3 text-sm font-semibold text-maroon hover:bg-sand">
            Read all {business.rating.count} reviews on Google
          </a>
          <a href={business.reviewUrl} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-maroon px-5 py-3 text-sm font-semibold text-cream hover:bg-maroon-deep">
            <Star className="size-4 fill-gold text-gold" aria-hidden="true" /> Write a review
          </a>
        </div>
      </div>
    </section>
  )
}

export { Stars }
