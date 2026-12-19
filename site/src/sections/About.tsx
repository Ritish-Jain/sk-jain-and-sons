import FadeContent from '@/components/FadeContent'
import { SectionHeading } from './shared'

const points = [
  { title: 'Manufacturers first', text: 'We make our own suits and kurtis in Amritsar, so quality is in our hands from fabric to finish.' },
  { title: 'Rooted in the Golden Temple bazaar', text: 'Our shop sits in Katra Ahluwalia, Bazar Bikaneria — the heart of Amritsar’s cloth market.' },
  { title: 'Authentic Amritsari style', text: 'From phulkari to woolen suits for winter, our collection is the real thing, not a copy.' },
]

export default function About() {
  return (
    <section id="about" className="py-14 sm:py-20 md:py-28" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeadingLeft />
          <p className="text-lg text-muted-foreground">
            Welcome to S K Jain &amp; Sons, your go-to place for Amritsari ethnic clothing. We are a family business
            and a wholesale kurta and suit store in Amritsar, and because we manufacture in the centre of the city,
            our collection is authentic and made to last.
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            Whether you run a boutique and need steady stock, or you are visiting the Golden Temple and want a suit
            to take home, you will find it here — phulkari suits, Punjabi suits, unstitched woolen suits, palazzo
            suits and Golden Temple bazaar dress materials. And for boutiques, tailors and embroiderers we stock
            all types of laces, zari and embroidery threads, beads and tilla.
          </p>
        </div>
        <FadeContent stagger={0.12} className="space-y-4">
          {points.map((p) => (
            <div key={p.title} className="flex gap-4 rounded-2xl border border-border bg-white p-6 shadow-sm">
              <span className="mt-1 size-3 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
              <div>
                <h3 className="text-xl font-semibold text-maroon-deep">{p.title}</h3>
                <p className="mt-1 text-muted-foreground">{p.text}</p>
              </div>
            </div>
          ))}
        </FadeContent>
      </div>
    </section>
  )
}

function SectionHeadingLeft() {
  return (
    <div className="[&>div]:mx-0 [&>div]:text-left [&>div]:mb-6 [&_.sewn-line]:mx-0">
      <SectionHeading id="about-title" eyebrow="About us" title="A family of makers in the heart of Amritsar" />
    </div>
  )
}
