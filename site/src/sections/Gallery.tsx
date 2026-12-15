import { useEffect, useState } from 'react'
import { business } from '@/business'
import { getLivePlace, type LivePhoto } from '@/livePlace'
import { SectionHeading } from './shared'

type Photo = { src: string; alt: string; author?: string; authorUrl?: string; width?: number; height?: number }

/**
 * Shop photos. Uses business.gallery when photos are listed there; otherwise shows the
 * photos from the shop's Google listing, loaded live (with credit to each photographer).
 * Renders nothing when there are no photos.
 */
export default function Gallery() {
  const [live, setLive] = useState<LivePhoto[]>([])
  useEffect(() => {
    if (business.gallery.length) return
    let on = true
    getLivePlace().then((d) => on && d?.photos?.length && setLive(d.photos))
    return () => { on = false }
  }, [])

  const photos: Photo[] = business.gallery.length
    ? business.gallery
    : live.map((p, i) => ({ ...p, alt: `Photo ${i + 1} of ${business.name}, Amritsar, from Google Maps` }))
  if (!photos.length) return null
  const fromGoogle = !business.gallery.length

  return (
    <section id="gallery" className="bg-sand/60 py-20 md:py-28" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading id="gallery-title" eyebrow="From the shop" title="A look inside the shop" />
        <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
          {photos.map((g) => (
            <figure key={g.src} className="break-inside-avoid">
              <img src={g.src} alt={g.alt} width={g.width} height={g.height} loading="lazy" decoding="async" referrerPolicy="no-referrer" className="h-auto w-full rounded-2xl object-cover shadow-sm" />
              {g.author && (
                <figcaption className="mt-1 text-xs text-muted-foreground">
                  Photo: {g.authorUrl ? <a href={g.authorUrl} target="_blank" rel="noopener" className="hover:underline">{g.author}</a> : g.author}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
        {fromGoogle && <p className="mt-2 text-xs text-muted-foreground">Photos from Google Maps</p>}
      </div>
    </section>
  )
}
