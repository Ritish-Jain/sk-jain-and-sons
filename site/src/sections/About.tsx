import { SectionHeading } from './shared'

const points = [
  { title: 'We make what we sell', text: 'Our suits and kurtis are made in Amritsar, so we control the quality from fabric to finish.' },
  { title: 'In the Golden Temple bazaar', text: 'The shop is in Katra Ahluwalia, Bazar Bikaneria, in the middle of Amritsar’s cloth market.' },
  { title: 'Real Amritsari style', text: 'Phulkari, Punjabi suits and woollen suits for the winter, made the way Amritsar wears them.' },
]

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:px-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionHeading id="about-title" title="A family shop in the heart of Amritsar" />
          <p className="max-w-xl text-lg text-ink/85">
            S K Jain &amp; Sons is a family business: a manufacturer and wholesale suit and kurta store in Amritsar.
            Boutiques come to us for steady stock. Visitors to the Golden Temple come for a suit to take home.
            Tailors and embroiderers come for laces, zari and embroidery threads, beads and tilla.
          </p>
        </div>
        <ul className="self-end">
          {points.map((p) => (
            <li key={p.title} className="flex gap-4 border-b border-border py-5 first:pt-0">
              <span className="mt-2 size-3 shrink-0 rotate-45 bg-rani" aria-hidden="true" />
              <div>
                <h3 className="text-2xl text-madder">{p.title}</h3>
                <p className="mt-1 text-ink/80">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
