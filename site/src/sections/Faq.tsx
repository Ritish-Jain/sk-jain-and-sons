import { Plus } from 'lucide-react'
import { faqs } from '@/business'
import { SectionHeading } from './shared'

export default function Faq() {
  return (
    <section id="faq" className="py-16 md:py-24" aria-labelledby="faq-title">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <SectionHeading id="faq-title" title="Good to know before you visit" />
        <div className="border-t-2 border-madder">
          {faqs.map((f, i) => (
            <details key={f.q} className="group border-b border-dashed border-madder/30" open={i === 0}>
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-lg font-semibold text-madder [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-5 shrink-0 text-rani transition group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="pb-5 text-pretty text-ink/80">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
