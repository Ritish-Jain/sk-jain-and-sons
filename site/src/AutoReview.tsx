import { business } from './business'
import ReviewHelper from './sections/ReviewHelper'
import { Logo } from './sections/shared'

/** /auto-review: the link the shop sends customers after a sale. Helps them review on Google in their own words. */
export default function AutoReview() {
  return (
    <>
      <header className="border-b border-border bg-cream">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <Logo href="/" />
          <a href="/" className="inline-flex min-h-11 items-center text-sm font-semibold text-maroon hover:underline">Visit our website</a>
        </div>
      </header>
      <main className="phulkari-soft min-h-dvh py-8 md:py-14">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <ReviewHelper level="h1" title={`Thank you for shopping with ${business.name}!`} />
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {business.name} · Katra Ahluwalia, near the Golden Temple, Amritsar
          </p>
        </div>
      </main>
    </>
  )
}
