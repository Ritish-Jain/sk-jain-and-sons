import { Star } from 'lucide-react'
import { business } from '@/business'
import { SectionHeading } from './shared'
import ReviewHelper from './ReviewHelper'

function Stars({ className = 'size-5' }: { className?: string }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => <Star key={i} className={`${className} fill-pat text-pat`} />)}
    </span>
  )
}

export default function Reviews() {
  if (!business.reviews.length) return null
  const [first, ...rest] = business.reviews
  return (
    <section id="reviews" className="bg-cotton py-16 md:py-24" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading id="reviews-title" title={`Rated ${business.rating.value.toFixed(1)} by our customers`}>
          <p className="mt-5 flex flex-wrap items-center gap-3 text-lg text-muted-foreground">
            <Stars /> {business.rating.count} reviews on Google
            <a href={business.reviewsUrl} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-tota underline decoration-2 underline-offset-4 hover:text-madder">
              Read them all
            </a>
          </p>
        </SectionHeading>

        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <figure>
            <blockquote className="font-display text-2xl leading-snug text-madder md:text-3xl">“{first.text}”</blockquote>
            <figcaption className="mt-4 font-semibold text-ink">{first.author} <span className="font-normal text-muted-foreground">on Google</span></figcaption>
          </figure>
          <div className="divide-y divide-border">
            {rest.map((r) => (
              <figure key={r.author} className="py-5 first:pt-0">
                <Stars className="size-4" />
                <blockquote className="mt-2 text-ink/85">“{r.text}”</blockquote>
                <figcaption className="mt-2 text-sm font-semibold text-ink">{r.author} <span className="font-normal text-muted-foreground">on Google</span></figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-14"><ReviewHelper /></div>
      </div>
    </section>
  )
}

export { Stars }
