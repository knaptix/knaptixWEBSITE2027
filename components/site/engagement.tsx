import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { engagements } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Engagement() {
  return (
    <section aria-labelledby="engagement-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          id="engagement-title"
          eyebrow="06 / Engagement model"
          title="Not every business needs the same kind of partnership."
          lead="We offer different ways to work together, depending on your requirements."
        />

        <ul className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {engagements.map((e, i) => {
            const featured = e.name === 'Partner'
            return (
              <Reveal
                as="li"
                key={e.name}
                delay={i * 0.08}
                className={cn(
                  'flex flex-col gap-6 rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl',
                  featured
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'bg-card hover:border-primary/40',
                )}
              >
                <p
                  className={cn(
                    'font-mono text-xs tracking-widest uppercase',
                    featured ? 'text-primary-foreground/80' : 'text-muted-foreground',
                  )}
                >
                  Knaptixx
                </p>
                <h3 className="-mt-4 text-3xl font-semibold tracking-tight">{e.name}</h3>
                <p className={cn('leading-relaxed', featured ? 'text-primary-foreground/90' : 'text-muted-foreground')}>
                  {e.body}
                </p>
                <div className={cn('mt-auto border-t pt-5', featured ? 'border-primary-foreground/25' : '')}>
                  <p
                    className={cn(
                      'font-mono text-xs tracking-widest uppercase',
                      featured ? 'text-primary-foreground/80' : 'text-primary',
                    )}
                  >
                    Engagement
                  </p>
                  <p className="mt-2 text-sm font-medium">{e.engagement}</p>
                </div>
              </Reveal>
            )
          })}
        </ul>

        <Reveal className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl leading-relaxed text-pretty text-muted-foreground italic">
            One project can solve a requirement. The right partnership can improve the way your
            business operates over time.
          </p>
          <Link
            href="#contact"
            className="group inline-flex h-12 w-fit shrink-0 items-center gap-2 rounded-lg bg-ink px-6 text-sm font-medium text-ink-foreground transition-colors hover:bg-ink/90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            Find Your Right Engagement
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
