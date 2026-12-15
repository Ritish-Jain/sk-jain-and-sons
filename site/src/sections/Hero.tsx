import { Star } from 'lucide-react'
import BlurText from '@/components/BlurText'
import CircularText from '@/components/CircularText'
import { business, formatPhone, hoursSummary, telLink, whatsappLink, whatsappNumber } from '@/business'
import { DirectionsButton, WhatsAppButton } from './shared'

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="px-3 pt-4 md:px-6 md:pt-8">
      {/* The signboard */}
      <div className="signboard mx-auto max-w-6xl px-6 py-9 text-madder sm:px-10 md:px-14 md:py-14">
        <p lang="pa" className="font-pa text-xl font-semibold text-madder md:text-2xl">ਜੀ ਆਇਆਂ ਨੂੰ</p>
        <h1 id="hero-title" className="mt-2">
          <BlurText
            text="S K Jain & Sons"
            animateBy="letters"
            delay={35}
            trigger="load"
            className="block text-[3.4rem] leading-[0.95] sm:text-7xl md:text-[7.5rem] lg:text-[8.5rem]"
          />
          <span className="mt-4 block max-w-3xl font-sans text-xl font-semibold leading-snug text-madder-deep md:text-2xl">
            Punjabi suits, phulkari, laces and zari in Katra Ahluwalia, Amritsar
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-3 border-t-2 border-dashed border-madder/40 pt-6 sm:flex-row sm:flex-wrap sm:gap-x-10">
          {telLink && (
            <a href={telLink} className="group flex min-h-11 items-baseline gap-3 py-1">
              <span className="text-sm font-semibold">Call</span>
              <span className="font-display text-3xl group-hover:underline md:text-4xl">{formatPhone(business.phone)}</span>
            </a>
          )}
          {whatsappNumber && (
            <a href={whatsappLink()} target="_blank" rel="noopener" className="group flex min-h-11 items-baseline gap-3 py-1">
              <span className="text-sm font-semibold">WhatsApp</span>
              <span className="font-display text-3xl group-hover:underline md:text-4xl">{formatPhone(whatsappNumber)}</span>
            </a>
          )}
        </div>
      </div>

      {/* Under the sign */}
      <div className="mx-auto grid max-w-6xl gap-10 px-3 py-10 md:grid-cols-[1fr_auto] md:items-center md:px-0 md:py-14">
        <div>
          {business.announcement && (
            <a href="#woolen-suits" className="mb-5 inline-flex items-center gap-2 rounded-md bg-rani px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#a3164f]">
              New: {business.announcement}
            </a>
          )}
          <p className="max-w-2xl text-pretty text-xl leading-relaxed text-ink/85">
            We make and sell women’s ethnic wear: Punjabi and woollen suits, phulkari dupattas, kurtis and palazzo
            sets. We also stock laces, zari and embroidery threads, beads and tilla. The shop is a short walk from the
            Golden Temple, and both shoppers and wholesale buyers are welcome.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <WhatsAppButton label="Ask for latest designs" />
            <DirectionsButton />
          </div>
          <a href={business.reviewsUrl} target="_blank" rel="noopener" className="mt-7 inline-flex min-h-11 items-center gap-2 text-ink/80 hover:text-madder">
            <span className="inline-flex" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-5 fill-pat text-pat" />)}</span>
            <span><strong className="text-madder">{business.rating.value.toFixed(1)}</strong> on Google, from {business.rating.count} reviews</span>
          </a>
        </div>

        <div className="hidden justify-self-center md:block" aria-label={hoursSummary()} role="img">
          <CircularText
            text="OPEN EVERY DAY ✦ 5:30 AM TO 11:30 PM ✦ "
            size={190}
            fontSize={13}
            fontWeight={700}
            letterSpacing={1}
            color="#5e1a12"
            spinDuration={40}
            onHover="pause"
            ring
            ringColor="#f2b100"
          >
            <span className="font-display text-2xl text-rani">Daily</span>
          </CircularText>
        </div>
        <p className="text-lg font-semibold text-madder md:hidden">{hoursSummary()}</p>
      </div>
    </section>
  )
}
