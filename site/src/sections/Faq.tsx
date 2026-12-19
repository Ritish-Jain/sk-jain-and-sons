import { ChevronDown } from 'lucide-react'
import { faqs } from '@/business'
import { SectionHeading } from './shared'

export default function Faq() {
  return (
    <section id="faq" className="bg-sand/60 py-14 sm:py-20 md:py-28" aria-labelledby="faq-title">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <SectionHeading id="faq-title" eyebrow="Questions" title="Good to know before you visit" />
        <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white">
          {faqs.map((f, i) => (
            <details key={f.q} className="group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left font-semibold text-maroon-deep md:p-6 [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="size-5 shrink-0 text-rani transition group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 text-muted-foreground md:px-6 md:pb-6">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
