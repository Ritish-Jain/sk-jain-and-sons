import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { directionsLink, telLink, whatsappLink } from '@/business'
import { cn } from '@/lib/utils'
import SewnLine from '@/components/SewnLine'

export function Logo({ className, light = false, href = '#top' }: { className?: string; light?: boolean; href?: string }) {
  return (
    <a href={href} className={cn('flex min-h-11 items-center gap-2.5', className)}>
      <svg viewBox="0 0 40 40" className="size-9 shrink-0" aria-hidden="true">
        <path d="M20 1 L39 20 L20 39 L1 20 Z" fill="#7a1f2b" />
        <path d="M20 6 L34 20 L20 34 L6 20 Z" fill="none" stroke="#e8a33d" strokeWidth="1.5" />
        <text x="20" y="24.5" textAnchor="middle" fontFamily="Fraunces Variable, Georgia, serif" fontSize="12" fontWeight="700" fill="#fff8ee">SKJ</text>
      </svg>
      <span className="leading-none">
        <span className={cn('block font-display text-lg font-semibold tracking-tight', light ? 'text-cream' : 'text-maroon')}>
          S K Jain <span className="text-gold">&amp;</span> Sons
        </span>
        <span className={cn('mt-0.5 block whitespace-nowrap text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.18em]', light ? 'text-gold-soft' : 'text-muted-foreground')}>
          Katra Ahluwalia · Amritsar
        </span>
      </span>
    </a>
  )
}

export function SectionHeading({ eyebrow, title, intro, light = false, id }: { eyebrow: string; title: string; intro?: string; light?: boolean; id?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
      <p className={cn('mb-3 text-xs font-semibold uppercase tracking-[0.25em]', light ? 'text-gold' : 'text-rani')}>{eyebrow}</p>
      <h2 id={id} className={cn('text-balance text-3xl font-semibold md:text-5xl', light ? 'text-cream' : 'text-maroon-deep')}>{title}</h2>
      <SewnLine className="mx-auto mt-5 w-[145px]" />
      {intro && <p className={cn('mt-4 text-balance text-base md:text-lg', light ? 'text-cream/80' : 'text-muted-foreground')}>{intro}</p>}
    </div>
  )
}

const base = 'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition active:scale-[0.98] min-h-11'

export function WhatsAppButton({ message, className, label = 'Enquire on WhatsApp' }: { message?: string; className?: string; label?: string }) {
  const href = whatsappLink(message)
  if (!href) return null
  return (
    <a href={href} target="_blank" rel="noopener" className={cn(base, 'bg-whatsapp text-white shadow-lg shadow-whatsapp/25 hover:brightness-110', className)}>
      <MessageCircle className="size-4" aria-hidden="true" /> {label}
    </a>
  )
}

export function CallButton({ className, label = 'Call the shop' }: { className?: string; label?: string }) {
  if (!telLink) return null
  return (
    <a href={telLink} className={cn(base, 'bg-maroon text-cream hover:bg-maroon-deep', className)}>
      <Phone className="size-4" aria-hidden="true" /> {label}
    </a>
  )
}

export function DirectionsButton({ className, label = 'Get directions' }: { className?: string; label?: string }) {
  return (
    <a href={directionsLink} target="_blank" rel="noopener" className={cn(base, 'border border-maroon/25 bg-white/70 text-maroon backdrop-blur hover:bg-white', className)}>
      <MapPin className="size-4" aria-hidden="true" /> {label}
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
