import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo, WhatsAppButton, CallButton } from './shared'
import { cn } from '@/lib/utils'

const links = [
  { href: '#collections', label: 'Collections' },
  { href: '#wholesale', label: 'Wholesale' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
  { href: '#visit', label: 'Visit us' },
]

/** `home` is false on the inner pages, where the section links point back to the home page. */
export default function Header({ home = true }: { home?: boolean }) {
  const base = home ? '' : '/'
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 transition-all', scrolled || open ? 'bg-cream/90 shadow-sm backdrop-blur-md' : 'bg-transparent')}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-20 md:px-6">
        <Logo href={home ? '#top' : '/'} />
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={base + l.href} className="inline-flex min-h-11 items-center text-sm font-medium text-ink/80 transition hover:text-maroon">{l.label}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <CallButton label="Call" className="px-4 py-2.5" />
          <WhatsAppButton label="WhatsApp" className="px-4 py-2.5" />
        </div>
        <button
          ref={toggleRef}
          type="button"
          className="grid size-11 place-items-center rounded-full text-maroon lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="h-[calc(100dvh-4rem)] border-t border-border bg-cream px-6 py-6 lg:hidden">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <a href={base + l.href} onClick={() => setOpen(false)} className="block rounded-lg py-3 font-display text-2xl text-maroon-deep">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
