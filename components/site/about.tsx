import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-ink py-24 text-ink-foreground md:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal className="relative order-last overflow-hidden rounded-2xl border border-ink-border lg:order-first">
          <Image
            src="/images/studio.png"
            alt="A small Knaptixx team collaborating over laptops and system architecture sketches"
            width={1200}
            height={900}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[4/3] h-auto w-full object-cover"
          />
          <p className="absolute bottom-3 left-3 rounded-md bg-ink/80 px-2 py-1 font-mono text-[11px] text-ink-muted backdrop-blur">
            Illustrative image — replace with team photography
          </p>
        </Reveal>

        <div className="flex flex-col gap-8">
          <SectionHeading
            id="about-title"
            tone="dark"
            eyebrow="11 / About Knaptixx"
            title="Ambitious thinking. Practical execution."
          />
          <Reveal delay={0.1} className="flex flex-col gap-4 leading-relaxed text-ink-muted md:text-lg">
            <p>
              Knaptixx was built around a simple belief: businesses deserve technology that genuinely
              makes a difference.
            </p>
            <p>
              {"We bring together software development, AI, automation and digital growth to help businesses address real challenges and prepare for what's next."}
            </p>
            <p>
              Our ambition is to build a trusted technology company from Mumbai, serving businesses
              across India and beyond.
            </p>
            <p>
              We are building for the long term. Through better thinking, meaningful work and
              relationships that grow with our clients.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="flex flex-col gap-6">
            <p className="font-heading text-xl font-semibold tracking-tight text-balance text-ink-foreground">
              {"We are Knaptixx. And we believe there's always a better way to move forward."}
            </p>
            <Link
              href="#contact"
              className="group inline-flex w-fit items-center gap-2 rounded-md text-sm font-medium text-glow underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              Know More About Us
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
