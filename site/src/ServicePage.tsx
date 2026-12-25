import { ArrowRight, ChevronDown, ChevronRight } from 'lucide-react'
import { allRanges, business, fullAddress, hoursSummary } from './business'
import type { ServicePage as Page } from './servicePages'
import { servicePages } from './servicePages'
import Header from './sections/Header'
import Visit from './sections/Visit'
import Footer from './sections/Footer'
import MobileBar from './sections/MobileBar'
import { CallButton, DirectionsButton, WhatsAppButton } from './sections/shared'

/** An inner page for one of the shop's main ranges: /phulkari, /wholesale, /laces-and-zari. */
export default function ServicePage({ page }: { page: Page }) {
  const ranges = page.ranges.map((s) => allRanges.find((r) => r.slug === s)!).filter(Boolean)
  const others = servicePages.filter((p) => p.slug !== page.slug)
  return (
    <>
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Header home={false} />
      <main id="content">
        <section className="phulkari-soft pb-12 pt-24 md:pb-16 md:pt-32" aria-labelledby="page-title">
          <div className="mx-auto max-w-4xl px-4 md:px-6">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
                <li><a href="/" className="inline-flex min-h-11 items-center hover:text-maroon hover:underline">Home</a></li>
                <li aria-hidden="true"><ChevronRight className="size-4" /></li>
                <li aria-current="page" className="font-medium text-ink">{page.name}</li>
              </ol>
            </nav>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-rani">{page.eyebrow}</p>
            <h1 id="page-title" className="mt-3 text-balance text-4xl font-semibold text-maroon-deep md:text-5xl">{page.h1}</h1>
            <p className="mt-5 max-w-3xl text-lg text-ink/85">{page.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <WhatsAppButton label="Ask on WhatsApp" message={page.whatsapp} />
              <CallButton />
              <DirectionsButton />
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              <strong className="text-ink">{business.name}</strong> · {fullAddress} · {hoursSummary()}
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16" aria-labelledby="ranges-title">
          <div className="mx-auto max-w-4xl px-4 md:px-6">
            <h2 id="ranges-title" className="text-2xl font-semibold text-maroon-deep md:text-3xl">In the shop</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {ranges.map((r) => (
                <li key={r.slug} className="rounded-2xl border border-border bg-white p-5 shadow-sm">
                  <p className="font-display text-lg font-semibold text-maroon-deep">
                    {r.name} <span lang="pa" className="font-pa text-base font-normal text-rani">{r.pa}</span>
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{r.blurb}</p>
                </li>
              ))}
            </ul>

            <div className="mt-12 space-y-10">
              {page.sections.map((s) => (
                <div key={s.heading}>
                  <h2 className="text-2xl font-semibold text-maroon-deep">{s.heading}</h2>
                  {s.body.map((p) => <p key={p} className="mt-3 text-ink/85">{p}</p>)}
                  {s.list && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-6 text-ink/85">
                      {s.list.map((li) => <li key={li}>{li}</li>)}
                    </ul>
                  )}
                  {s.links && (
                    <p className="mt-2 flex flex-wrap gap-x-6">
                      {s.links.map((l) => (
                        <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center gap-1 font-semibold text-rani hover:underline">
                          {l.label} <ArrowRight className="size-4" aria-hidden="true" />
                        </a>
                      ))}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="bg-sand/60 py-12 md:py-16" aria-labelledby="faq-title">
          <div className="mx-auto max-w-3xl px-4 md:px-6">
            <h2 id="faq-title" className="text-2xl font-semibold text-maroon-deep md:text-3xl">Questions</h2>
            <div className="mt-6 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white">
              {page.faqs.map((f, i) => (
                <details key={f.q} className="group" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left font-semibold text-maroon-deep md:p-6 [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown className="size-5 shrink-0 text-rani transition group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="px-5 pb-5 text-muted-foreground md:px-6 md:pb-6">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Also see:{' '}
              {others.map((o, i) => (
                <span key={o.slug}>{i > 0 && ' · '}<a href={`/${o.slug}`} className="inline-block py-3 font-semibold text-rani hover:underline">{o.linkText}</a></span>
              ))}
            </p>
          </div>
        </section>

        <Visit />
      </main>
      <Footer home={false} />
      <MobileBar />
    </>
  )
}
