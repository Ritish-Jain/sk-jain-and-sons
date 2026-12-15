import type { ReactNode } from 'react'
import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { directionsLink, telLink, whatsappLink } from '@/business'
import { cn } from '@/lib/utils'

/** Wordmark: the shop name set like its signboard, with a phulkari diamond. */
export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <a href="#top" className={cn('flex items-center gap-2', className)}>
      <svg viewBox="0 0 20 20" className="size-5 shrink-0" aria-hidden="true">
        <path d="M10 0 L20 10 L10 20 L0 10 Z" fill="#f2b100" />
        <path d="M10 5 L15 10 L10 15 L5 10 Z" fill="#c41d63" />
      </svg>
      <span className={cn('font-display text-[1.35rem] leading-none', light ? 'text-white' : 'text-madder')}>S K Jain &amp; Sons</span>
    </a>
  )
}

/** Running-stitch divider */
export function Stitch({ className }: { className?: string }) {
  return <div className={cn('stitch text-pat', className)} aria-hidden="true" />
}

export function SectionHeading({ title, intro, light = false, id, children }: { title: string; intro?: ReactNode; light?: boolean; id?: string; children?: ReactNode }) {
  return (
    <div className="mb-10 max-w-3xl md:mb-12">
      <h2 id={id} className={cn('text-balance text-[2.3rem] md:text-6xl', light ? 'text-white' : 'text-madder')}>{title}</h2>
      <Stitch className={cn('mt-5 w-24', light ? 'text-pat' : 'text-rani')} />
      {intro && <p className={cn('mt-5 text-pretty text-lg', light ? 'text-white/85' : 'text-muted-foreground')}>{intro}</p>}
      {children}
    </div>
  )
}

const base = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 text-base font-semibold transition active:translate-y-px'

export function WhatsAppButton({ message, className, label = 'WhatsApp us' }: { message?: string; className?: string; label?: string }) {
  const href = whatsappLink(message)
  if (!href) return null
  return (
    <a href={href} target="_blank" rel="noopener" className={cn(base, 'bg-whatsapp text-white hover:bg-[#0f6332]', className)}>
      <MessageCircle className="size-5" aria-hidden="true" /> {label}
    </a>
  )
}

export function CallButton({ className, label = 'Call the shop' }: { className?: string; label?: string }) {
  if (!telLink) return null
  return (
    <a href={telLink} className={cn(base, 'bg-madder text-white hover:bg-madder-deep', className)}>
      <Phone className="size-5" aria-hidden="true" /> {label}
    </a>
  )
}

export function DirectionsButton({ className, label = 'Get directions' }: { className?: string; label?: string }) {
  return (
    <a href={directionsLink} target="_blank" rel="noopener" className={cn(base, 'border-2 border-madder text-madder hover:bg-madder hover:text-white', className)}>
      <MapPin className="size-5" aria-hidden="true" /> {label}
    </a>
  )
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  )
}
