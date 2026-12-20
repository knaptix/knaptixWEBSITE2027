import { About } from '@/components/site/about'
import { Audiences } from '@/components/site/audiences'
import { Commitment } from '@/components/site/commitment'
import { Contact } from '@/components/site/contact'
import { Difference } from '@/components/site/difference'
import { Engagement } from '@/components/site/engagement'
import { Faq } from '@/components/site/faq'
import { Footer } from '@/components/site/footer'
import { Hero } from '@/components/site/hero'
import { Industries } from '@/components/site/industries'
import { Navbar } from '@/components/site/navbar'
import { Philosophy } from '@/components/site/philosophy'
import { Pillars } from '@/components/site/pillars'
import { Process } from '@/components/site/process'
import { Stats } from '@/components/site/stats'
import { Testimonials } from '@/components/site/testimonials'
import { TrustStrip } from '@/components/site/trust-strip'
import { Work } from '@/components/site/work'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <Philosophy />
        <Pillars />
        <Stats />
        <Difference />
        <Audiences />
        <Industries />
        <Engagement />
        <Process />
        <Work />
        <Commitment />
        <Testimonials />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
