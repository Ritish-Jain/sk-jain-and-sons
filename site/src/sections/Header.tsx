import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo, WhatsAppButton, CallButton } from './shared'
import { cn } from '@/lib/utils'

const links = [
  { href: '#collections', label: 'What we sell' },
  { href: '#wholesale', label: 'Wholesale' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
  { href: '#visit', label: 'Visit us' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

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
    <header className="sticky top-0 z-50 border-b border-border bg-muslin/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="font-semibold text-ink/80 underline-offset-8 hover:text-madder hover:underline hover:decoration-rani hover:decoration-2">{l.label}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <CallButton label="Call" className="min-h-10 px-4" />
          <WhatsAppButton label="WhatsApp" className="min-h-10 px-4" />
        </div>
        <button
          ref={toggleRef}
          type="button"
          className="grid size-11 place-items-center rounded-md text-madder lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className={cn('h-[calc(100dvh-4rem)] border-t border-border bg-muslin px-6 py-6 lg:hidden')}>
          <ul>
            {links.map((l) => (
              <li key={l.href} className="border-b border-border">
                <a href={l.href} onClick={() => setOpen(false)} className="block py-4 font-display text-3xl text-madder">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
