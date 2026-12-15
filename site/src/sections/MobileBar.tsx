import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { directionsLink, telLink, whatsappLink } from '@/business'

/** Thumb-reach contact bar on phones */
export default function MobileBar() {
  const wa = whatsappLink()
  const item = 'flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 text-xs font-semibold'
  return (
    <nav aria-label="Quick contact" className="fixed inset-x-3 bottom-3 z-40 flex overflow-hidden rounded-md border-2 border-pat bg-madder-deep text-white shadow-xl lg:hidden" style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>
      {telLink && <a href={telLink} className={item}><Phone className="size-5" aria-hidden="true" />Call</a>}
      {wa && <a href={wa} target="_blank" rel="noopener" className={`${item} bg-whatsapp`}><MessageCircle className="size-5" aria-hidden="true" />WhatsApp</a>}
      <a href={directionsLink} target="_blank" rel="noopener" className={item}><MapPin className="size-5" aria-hidden="true" />Directions</a>
    </nav>
  )
}
