import FadeContent from '@/components/FadeContent'
import { business } from '@/business'
import { SectionHeading } from './shared'

/** Renders only once photos are added to business.gallery */
export default function Gallery() {
  if (!business.gallery.length) return null
  return (
    <section id="gallery" className="bg-sand/60 py-14 sm:py-20 md:py-28" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading id="gallery-title" eyebrow="From the shop" title="A look at our latest designs" />
        <FadeContent stagger={0.06} className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
          {business.gallery.map((g) => (
            <img key={g.src} src={g.src} alt={g.alt} loading="lazy" decoding="async" className="w-full break-inside-avoid rounded-2xl object-cover shadow-sm" />
          ))}
        </FadeContent>
      </div>
    </section>
  )
}
