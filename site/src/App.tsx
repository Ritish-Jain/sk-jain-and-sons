import Header from './sections/Header'
import Hero from './sections/Hero'
import Marquee from './sections/Marquee'
import Collections from './sections/Collections'
import Wholesale from './sections/Wholesale'
import About from './sections/About'
import Gallery from './sections/Gallery'
import Faq from './sections/Faq'
import Reviews from './sections/Reviews'
import Visit from './sections/Visit'
import Footer from './sections/Footer'
import MobileBar from './sections/MobileBar'
import AutoReview from './AutoReview'
import ServicePage from './ServicePage'
import { servicePageFor, servicePages } from './servicePages'

/** 'home', 'auto-review', or the slug of a service page such as 'phulkari'. */
export type Page = string

/** Which page a URL path shows. */
export function pageFor(pathname: string): Page {
  const path = pathname.replace(/\/+$/, '').replace(/\.html$/, '').slice(1)
  if (path === 'auto-review') return 'auto-review'
  return servicePages.some((p) => p.slug === path) ? path : 'home'
}

export default function App({ page = 'home' }: { page?: Page }) {
  if (page === 'auto-review') return <AutoReview />
  const service = servicePageFor(page)
  if (service) return <ServicePage page={service} />
  return (
    <>
      <a href="#collections" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Collections />
        <Wholesale />
        <About />
        <Gallery />
        <Reviews />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
