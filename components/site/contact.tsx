import { Mail, MapPin, Phone } from 'lucide-react'
import { site } from '@/lib/site'
import { ContactForm } from './contact-form'
import { Reveal } from './reveal'

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-ink py-24 text-ink-foreground md:py-32"
    >
      <div aria-hidden="true" className="bg-tech-grid mask-fade-y absolute inset-0 -z-10 opacity-70" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-96 bg-[radial-gradient(ellipse_50%_60%_at_20%_100%,color-mix(in_oklab,var(--primary)_30%,transparent),transparent_70%)]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <Reveal className="flex flex-col gap-6 lg:col-span-5">
          <p className="font-mono text-xs tracking-widest text-glow uppercase">13 / Contact</p>
          <h2 id="contact-title" className="text-4xl leading-tight font-semibold tracking-tight text-balance md:text-6xl">
            Your next stage deserves better thinking.
          </h2>
          <p className="text-lg leading-relaxed text-ink-muted">
            A new product. A smarter operation. A stronger digital presence.
          </p>
          <p className="leading-relaxed text-ink-muted">
            {"Whatever your business needs next, let's understand the challenge and build the right solution."}
          </p>
          <p className="font-heading text-xl font-semibold">{"Let's make your next move count."}</p>

          <ul className="mt-4 flex flex-col gap-4 border-t border-ink-border pt-8">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 rounded-md hover:text-glow focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
                <Mail className="size-5 text-glow" aria-hidden="true" />
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-3 rounded-md hover:text-glow focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
                <Phone className="size-5 text-glow" aria-hidden="true" />
                {site.phone}
              </a>
            </li>
            <li className="inline-flex items-center gap-3 text-ink-muted">
              <MapPin className="size-5 text-glow" aria-hidden="true" />
              {site.office}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
