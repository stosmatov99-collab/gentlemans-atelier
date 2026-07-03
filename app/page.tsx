import { About } from '@/components/about'
import { Barbers } from '@/components/barbers'
import { Booking } from '@/components/booking'
import { Faq } from '@/components/faq'
import { Gallery } from '@/components/gallery'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Testimonials } from '@/components/testimonials'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <About />
        <Barbers />
        <Gallery />
        <Testimonials />
        <Booking />
        <Faq />
      </main>
      <SiteFooter />
    </>
  )
}
