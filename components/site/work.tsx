import { ArrowRight, ImageIcon } from 'lucide-react'
import Link from 'next/link'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const placeholders = [
  { tag: 'Software development' },
  { tag: 'AI systems' },
  { tag: 'Automation' },
  { tag: 'Digital growth' },
]

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="bg-ink py-24 text-ink-foreground md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="work-title"
            tone="dark"
            eyebrow="08 / Work"
            title="We believe our work should speak for itself."
            lead="Behind every digital solution is a business requirement that needs to be understood and addressed. Explore our work across software development, AI systems, automation and digital growth."
          />
          <Link
            href="#contact"
            className="group inline-flex h-12 w-fit shrink-0 items-center gap-2 rounded-lg border border-ink-border px-6 text-sm font-medium transition-colors hover:bg-ink-surface focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            Explore Our Work
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-16 grid gap-4 md:grid-cols-2">
          {placeholders.map((p, i) => (
            <Reveal
              as="li"
              key={p.tag}
              delay={(i % 2) * 0.1}
              className="group flex flex-col overflow-hidden rounded-2xl border border-ink-border bg-ink-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/60"
            >
              <div className="bg-tech-grid flex aspect-[16/9] items-center justify-center border-b border-dashed border-ink-border">
                <span className="flex flex-col items-center gap-2 font-mono text-xs text-ink-muted">
                  <ImageIcon className="size-6" aria-hidden="true" />
                  [Case study screenshot]
                </span>
              </div>
              <div className="flex flex-col gap-4 p-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full border border-ink-border px-3 py-1 font-mono text-xs text-glow">
                    {p.tag}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">Placeholder</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight">[Approved case study title]</h3>
                <dl className="grid grid-cols-3 gap-4 border-t border-ink-border pt-4 text-sm">
                  {['Challenge', 'Solution', 'Verified outcome'].map((label) => (
                    <div key={label} className="flex flex-col gap-1">
                      <dt className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">{label}</dt>
                      <dd className="text-ink-foreground/80">{label === 'Verified outcome' ? '[Metric]' : '[Add]'}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ink-muted">
          Placeholder: insert three to four approved case studies with real screenshots, business
          challenges, solutions and verified outcomes.
        </p>
      </div>
    </section>
  )
}
