import { useId, useState } from 'react'
import { Check, Copy, ExternalLink, Sparkles, Star } from 'lucide-react'
import { allRanges, business } from '@/business'
import { cn } from '@/lib/utils'

/** What a customer might want to mention, with a few ways of saying each. */
export const highlights = [
  { label: 'Good fabric quality', says: ['the fabric quality is really good', 'the material feels good and lasts', 'the quality of the cloth is excellent'] },
  { label: 'Lots of variety', says: ['there is a lot of variety to choose from', 'they have so many designs and colours', 'the collection is huge'] },
  { label: 'Fair prices', says: ['the prices are fair', 'the rates are very reasonable', 'it is good value for money'] },
  { label: 'Helpful staff', says: ['the staff were helpful', 'the shopkeepers were polite and patient', 'they helped me pick the right one'] },
  { label: 'Good wholesale rates', says: ['the wholesale rates are good', 'they give good rates for bulk orders', 'buying wholesale here is worth it'] },
  { label: 'Quick service', says: ['the service was quick', 'they were fast and did not keep me waiting', 'everything was packed quickly'] },
  { label: 'Easy to find', says: ['the shop is easy to find near the Golden Temple', 'it is just a short walk from Darbar Sahib', 'the location near the Golden Temple is very convenient'] },
  { label: 'Open late', says: ['it is open early and late', 'they are open till 11:30 at night, which helped', 'the long opening hours are very handy'] },
] as const

const openers = [
  (b: string) => `I bought ${b} from S K Jain & Sons.`,
  (b: string) => `Got ${b} from S K Jain & Sons in Katra Ahluwalia.`,
  (b: string) => `Shopped for ${b} at S K Jain & Sons.`,
]
const closers = ['Would recommend.', 'Will visit again.', 'Happy with my purchase.', 'Worth a visit if you are in Amritsar.']

const pick = <T,>(xs: readonly T[], rnd: () => number) => xs[Math.floor(rnd() * xs.length)]
const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`)
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/**
 * Writes a review from only what the customer ticked. The wording is varied
 * (so no two customers post identical text) but it never adds anything they didn't choose.
 */
export function buildDraft(bought: string[], liked: string[], rnd: () => number = Math.random) {
  const parts: string[] = []
  if (bought.length) parts.push(pick(openers, rnd)(list(bought.map((b) => b.toLowerCase()))))
  const says = highlights.filter((h) => liked.includes(h.label)).map((h) => pick(h.says, rnd))
  if (says.length) parts.push(`${cap(list(says))}.`)
  if (parts.length) parts.push(pick(closers, rnd))
  return parts.join(' ')
}

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        'inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition',
        on ? 'border-maroon bg-maroon text-cream' : 'border-border bg-cream/60 text-ink hover:border-maroon/40',
      )}
    >
      {on && <Check className="size-4" aria-hidden="true" />}
      {children}
    </button>
  )
}

const toggle = (xs: string[], x: string) => (xs.includes(x) ? xs.filter((y) => y !== x) : [...xs, x])

export default function ReviewHelper() {
  const [bought, setBought] = useState<string[]>([])
  const [liked, setLiked] = useState<string[]>([])
  const [text, setText] = useState('')
  const [status, setStatus] = useState('')
  const textId = useId()

  const canDraft = bought.length + liked.length > 0

  const copyAndOpen = () => {
    const review = text.trim()
    // Start the copy while the page still has focus, then open Google in the same tap.
    const copied = review && navigator.clipboard ? navigator.clipboard.writeText(review) : Promise.reject(new Error('nothing to copy'))
    window.open(business.reviewUrl, '_blank', 'noopener')
    copied.then(
      () => setStatus('Copied! Paste it into the Google review box, choose your stars and post.'),
      () => setStatus(review ? 'Google is open in a new tab. Copy your text from the box above and paste it there.' : 'Google is open in a new tab. Choose your stars and write your review there.'),
    )
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8">
      <h3 className="text-2xl font-semibold text-maroon-deep md:text-3xl">Shopped with us? Write a review</h3>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Tap what you bought and what you liked, and we’ll write the review for you. Change anything you want, then post it on Google in two taps.
      </p>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold uppercase tracking-widest text-rani">What did you buy?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {allRanges.map((r) => (
            <Chip key={r.slug} on={bought.includes(r.name)} onClick={() => setBought((b) => toggle(b, r.name))}>{r.name}</Chip>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold uppercase tracking-widest text-rani">What did you like?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {highlights.map((h) => (
            <Chip key={h.label} on={liked.includes(h.label)} onClick={() => setLiked((l) => toggle(l, h.label))}>{h.label}</Chip>
          ))}
        </div>
      </fieldset>

      <button
        type="button"
        disabled={!canDraft}
        onClick={() => { setText(buildDraft(bought, liked)); setStatus('') }}
        className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-5 font-semibold text-maroon-deep transition hover:bg-gold-soft disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Sparkles className="size-4" aria-hidden="true" /> {text ? 'Write it differently' : 'Write my review'}
      </button>

      <label htmlFor={textId} className="mt-6 block text-sm font-medium">Your review (edit as you like)</label>
      <textarea
        id={textId}
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Or write in your own words: English, Hindi or Punjabi"
        className="mt-1 w-full rounded-xl border border-border bg-cream/50 px-4 py-3 text-base outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
      />

      <button
        type="button"
        onClick={copyAndOpen}
        className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-maroon px-6 font-semibold text-cream transition hover:bg-maroon-deep"
      >
        {text.trim() ? <Copy className="size-5" aria-hidden="true" /> : <Star className="size-5 fill-gold text-gold" aria-hidden="true" />}
        {text.trim() ? 'Copy and open Google reviews' : 'Open Google reviews'}
        <ExternalLink className="size-4" aria-hidden="true" />
      </button>
      <p role="status" className="mt-3 min-h-6 text-sm font-semibold text-[#0f5f30]">{status}</p>
      <p className="mt-1 text-xs text-muted-foreground">You post the review from your own Google account and choose the stars there.</p>
    </div>
  )
}
