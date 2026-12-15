import { useId, useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'
import { allRanges, business } from '@/business'
import { cn } from '@/lib/utils'

/** What a customer might want to mention, and how it reads in a sentence. */
export const highlights = [
  { label: 'Good fabric quality', phrase: 'the fabric quality is good' },
  { label: 'Lots of variety', phrase: 'there is a lot of variety to choose from' },
  { label: 'Fair prices', phrase: 'the prices are fair' },
  { label: 'Helpful staff', phrase: 'the staff were helpful' },
  { label: 'Good wholesale rates', phrase: 'the wholesale rates are good' },
  { label: 'Quick service', phrase: 'the service was quick' },
  { label: 'Easy to find', phrase: 'the shop is easy to find near the Golden Temple' },
  { label: 'Open late', phrase: 'it is open early and late' },
] as const

const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`)

/** Builds a starting sentence only from what the customer ticked: no invented praise. */
export function buildDraft(bought: string[], liked: string[]) {
  const parts: string[] = []
  if (bought.length) parts.push(`I bought ${list(bought.map((b) => b.toLowerCase()))} from S K Jain & Sons.`)
  if (liked.length) {
    const s = list(highlights.filter((h) => liked.includes(h.label)).map((h) => h.phrase))
    parts.push(`${s[0].toUpperCase()}${s.slice(1)}.`)
  }
  return parts.join(' ')
}

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        'inline-flex min-h-11 items-center gap-1.5 rounded-md border-2 px-3 text-sm font-semibold transition',
        on ? 'border-madder bg-madder text-white' : 'border-border bg-white text-ink hover:border-madder/50',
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
    // Start the copy while the page still has focus, then open Google in the same click.
    const copied = review && navigator.clipboard ? navigator.clipboard.writeText(review) : Promise.reject(new Error('nothing to copy'))
    window.open(business.reviewUrl, '_blank', 'noopener')
    copied.then(
      () => setStatus('Copied. Paste it into the Google review box, choose your stars and post.'),
      () => setStatus(review ? 'Google is open in a new tab. Copy your text from the box above and paste it there.' : 'Google is open in a new tab. Choose your stars and write your review there.'),
    )
  }

  return (
    <div className="rounded-md border-2 border-madder/15 bg-white p-5 md:p-8">
      <h3 className="text-3xl text-madder">Shopped with us? Write a review</h3>
      <p className="mt-2 max-w-2xl text-pretty text-ink/80">
        Not sure what to write? Tick what applies and we’ll start a sentence for you. Change it however you like, then post it on Google from your own account.
      </p>

      <fieldset className="mt-6">
        <legend className="font-semibold text-ink">What did you buy?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {allRanges.map((r) => (
            <Chip key={r.slug} on={bought.includes(r.name)} onClick={() => setBought(toggle(bought, r.name))}>{r.name}</Chip>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="font-semibold text-ink">What stood out?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {highlights.map((h) => (
            <Chip key={h.label} on={liked.includes(h.label)} onClick={() => setLiked(toggle(liked, h.label))}>{h.label}</Chip>
          ))}
        </div>
      </fieldset>

      <button
        type="button"
        disabled={!canDraft}
        onClick={() => { setText(buildDraft(bought, liked)); setStatus('') }}
        className="mt-5 inline-flex min-h-11 items-center rounded-md border-2 border-madder px-4 font-semibold text-madder transition hover:bg-madder hover:text-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-madder"
      >
        Start my review
      </button>

      <label htmlFor={textId} className="mt-6 block font-semibold text-ink">Your review</label>
      <textarea
        id={textId}
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write in your own words: English, Hindi or Punjabi"
        className="mt-2 w-full rounded-md border-2 border-border bg-muslin px-4 py-3 text-base outline-none focus:border-pat"
      />

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={copyAndOpen}
          className="inline-flex min-h-12 items-center gap-2 rounded-md bg-madder px-5 font-semibold text-white transition hover:bg-madder-deep active:translate-y-px"
        >
          <Copy className="size-5" aria-hidden="true" /> {text.trim() ? 'Copy and open Google reviews' : 'Open Google reviews'}
          <ExternalLink className="size-4" aria-hidden="true" />
        </button>
      </div>
      <p role="status" className="mt-3 min-h-6 font-semibold text-tota">{status}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Your review is posted by you, under your Google account, and you choose the stars there. Please write about your own visit. Google removes reviews that aren’t genuine.
      </p>
    </div>
  )
}
