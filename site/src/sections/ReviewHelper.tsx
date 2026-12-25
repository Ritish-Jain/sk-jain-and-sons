import { useId, useState } from 'react'
import { Check, Copy, ExternalLink, Lightbulb, Star } from 'lucide-react'
import { allRanges, business } from '@/business'
import { cn } from '@/lib/utils'
import { highlights, ideasFor } from './reviewText'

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

/**
 * Helps a customer write a Google review in their own words. It suggests what to think
 * about, but never writes the review, never picks stars and never asks how happy they
 * were first (so every customer gets the same path to Google).
 */
export default function ReviewHelper({ title = 'Shopped with us? Write a review', level = 'h3' }: { title?: string; level?: 'h1' | 'h3' }) {
  const [bought, setBought] = useState<string[]>([])
  const [liked, setLiked] = useState<string[]>([])
  const [text, setText] = useState('')
  const [status, setStatus] = useState('')
  const textId = useId()
  const Heading = level
  const ideas = ideasFor(bought, liked)

  const copyAndOpen = () => {
    const review = text.trim()
    // Start the copy while the page still has focus, then open Google in the same tap.
    const copied = review && navigator.clipboard ? navigator.clipboard.writeText(review) : Promise.reject(new Error('nothing to copy'))
    window.open(business.reviewUrl, '_blank', 'noopener')
    copied.then(
      () => setStatus('Copied! On Google, tap the stars, then long-press the review box and Paste.'),
      () => setStatus(review ? 'Google is open in a new tab. Copy your text from the box above and paste it there.' : 'Google is open in a new tab. Choose your stars and write your review there.'),
    )
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8">
      <Heading className="text-2xl font-semibold text-maroon-deep md:text-3xl">{title}</Heading>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Not sure what to write? Tap what you bought and what stood out, and we’ll suggest a few things you could mention. The review itself is yours: write it in your own words, in English, Hindi or Punjabi.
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
        <legend className="text-sm font-semibold uppercase tracking-widest text-rani">What stood out?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {highlights.map((h) => (
            <Chip key={h.label} on={liked.includes(h.label)} onClick={() => setLiked((l) => toggle(l, h.label))}>{h.label}</Chip>
          ))}
        </div>
      </fieldset>

      {ideas.length > 0 && (
        <div className="mt-6 rounded-xl bg-sand/70 p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-maroon-deep">
            <Lightbulb className="size-4 text-gold" aria-hidden="true" /> Things you could mention
          </p>
          <ul aria-label="Things you could mention" className="mt-2 list-disc space-y-1 pl-6 text-sm text-ink/85">
            {ideas.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      )}

      <label htmlFor={textId} className="mt-6 block text-sm font-medium">Your review</label>
      <textarea
        id={textId}
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write about your own visit, in English, Hindi or Punjabi"
        className="mt-1 w-full rounded-xl border border-border bg-cream/50 px-4 py-3 text-base outline-none focus:border-maroon focus:ring-2 focus:ring-maroon/25"
      />

      <button
        type="button"
        onClick={copyAndOpen}
        className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-maroon px-6 font-semibold text-cream transition hover:bg-maroon-deep"
      >
        {text.trim() ? <Copy className="size-5" aria-hidden="true" /> : <Star className="size-5 fill-gold text-gold" aria-hidden="true" />}
        {text.trim() ? 'Copy & post on Google' : 'Open Google reviews'}
        <ExternalLink className="size-4" aria-hidden="true" />
      </button>
      <p role="status" className="mt-3 min-h-6 text-sm font-semibold text-[#0f5f30]">{status}</p>
      <p className="mt-1 text-xs text-muted-foreground">You post the review from your own Google account and choose the stars there.</p>
    </div>
  )
}
