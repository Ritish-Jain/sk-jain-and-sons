import { business } from '@/business'
import { SectionHeading } from './shared'

/** Renders only once photos are added to business.gallery */
export default function Gallery() {
  if (!business.gallery.length) return null
  return (
    <section id="gallery" className="bg-cotton py-16 md:py-24" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading id="gallery-title" title="New in the shop" />
        <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
          {business.gallery.map((g) => (
            <img key={g.src} src={g.src} alt={g.alt} loading="lazy" decoding="async" className="w-full break-inside-avoid rounded-md object-cover" />
          ))}
        </div>
      </div>
    </section>
  )
}
