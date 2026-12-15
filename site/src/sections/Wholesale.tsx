import { SectionHeading, WhatsAppButton } from './shared'

const steps = [
  { title: 'Tell us what you need', text: 'Send the styles, fabrics, laces or threads, colours and quantity on WhatsApp, or walk into the shop.' },
  { title: 'See what’s available', text: 'We send photos of what’s in stock and what we can make for you.' },
  { title: 'Agree the order', text: 'Settle price and quantity directly with the maker. There’s no middleman.' },
  { title: 'Collect or get it delivered', text: 'Pick up from Katra Ahluwalia, or ask us about delivery.' },
]

export default function Wholesale() {
  return (
    <section id="wholesale" className="bg-madder py-16 text-white md:py-24" aria-labelledby="wholesale-title">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          light
          id="wholesale-title"
          title="Buying for your shop?"
          intro="We’re manufacturers, so boutiques, tailors and resellers buy straight from us at wholesale rates. Here’s how an order works."
        />
        <div className="darn mb-12 h-3 rounded-sm" style={{ ['--swatch' as string]: '#f2b100' }} aria-hidden="true" />
        <ol className="grid gap-8 md:grid-cols-4 md:gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-4 border-dashed border-pat/70 pt-4">
              <span className="font-display text-5xl text-pat" aria-hidden="true">{i + 1}</span>
              <h3 className="mt-2 text-2xl">{s.title}</h3>
              <p className="mt-2 text-white/85">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <WhatsAppButton label="Send a wholesale enquiry" message="Hello S K Jain & Sons, I'd like to place a wholesale enquiry. My shop / city: " />
        </div>
      </div>
    </section>
  )
}
