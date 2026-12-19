import { useEffect, useId, useState } from 'react'
import { Check, Copy, ExternalLink, Sparkles, Star } from 'lucide-react'
import { allRanges, business } from '@/business'
import { cn } from '@/lib/utils'
import { buildDraft, highlights, styles, type Style } from './reviewText'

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

export default function ReviewHelper({ autoStart = false, title = 'Shopped with us? Write a review', level = 'h3' }: { autoStart?: boolean; title?: string; level?: 'h1' | 'h3' }) {
  const [bought, setBought] = useState<string[]>([])
  const [liked, setLiked] = useState<string[]>([])
  const [style, setStyle] = useState<Style | 'any'>('any')
  const [text, setText] = useState('')
  const [status, setStatus] = useState('')
  const textId = useId()
  const Heading = level

  // On the shareable /auto-review link the review is ready as soon as the page opens.
  useEffect(() => {
    if (autoStart) setText(buildDraft([], [], 'any'))
  }, [autoStart])

  const write = () => {
    setText(buildDraft(bought, liked, style))
    setStatus('')
  }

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

  const choices = (
    <>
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

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold uppercase tracking-widest text-rani">Language</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {styles.map((s) => (
            <Chip key={s.id} on={style === s.id} onClick={() => setStyle(s.id)}>{s.label}</Chip>
          ))}
        </div>
      </fieldset>

      <button
        type="button"
        onClick={write}
        className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-5 font-semibold text-maroon-deep transition hover:bg-gold-soft"
      >
        <Sparkles className="size-4" aria-hidden="true" /> {text ? 'Write it differently' : 'Write my review'}
      </button>

    </>
  )
  const editor = (
    <>
      <label htmlFor={textId} className="mt-6 block text-sm font-medium">Your review (edit as you like)</label>
      <textarea
        id={textId}
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Or write in your own words: English, Hindi or Punjabi"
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
    </>
  )

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8">
      <Heading className="text-2xl font-semibold text-maroon-deep md:text-3xl">{title}</Heading>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {autoStart ? 'Your review is ready below. Change anything you want, then tap the button to post it on Google.' : 'Don’t know what to write? We’ll write it for you. Tap what you bought and liked to make it yours, change anything you want, then post it on Google.'}
      </p>

      {autoStart ? (
        <>
          {editor}
          <h2 className="mt-8 border-t border-border pt-6 font-sans text-base font-semibold text-maroon-deep">Want to change it? Tap what you bought and liked, then “Write it differently”.</h2>
          {choices}
        </>
      ) : (
        <>
          {choices}
          {editor}
        </>
      )}
      <p className="mt-1 text-xs text-muted-foreground">You post the review from your own Google account and choose the stars there.</p>
    </div>
  )
}
