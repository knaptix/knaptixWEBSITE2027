import { ArrowUpRight, BrainCircuit, Code2, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { pillars } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const icons = { build: Code2, intelligence: BrainCircuit, grow: TrendingUp } as const

export function Pillars() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative isolate overflow-hidden bg-ink py-24 text-ink-foreground md:py-32"
    >
      <div aria-hidden="true" className="bg-tech-grid mask-fade-y absolute inset-0 -z-10 opacity-60" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          id="services-title"
          tone="dark"
          eyebrow="02 / Services"
          title="Three capabilities. One business vision."
          lead="We organise everything we do around three connected capabilities."
        />

        <div className="mt-16 grid gap-4 lg:grid-cols-6">
          {pillars.map((pillar, i) => {
            const Icon = icons[pillar.id]
            return (
              <Reveal
                as="article"
                key={pillar.id}
                delay={i * 0.1}
                className={cn(
                  'group relative flex flex-col gap-8 rounded-2xl border border-ink-border bg-ink-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_0_1px_var(--primary),0_24px_60px_-20px_color-mix(in_oklab,var(--primary)_55%,transparent)]',
                  i === 0 ? 'lg:col-span-6 lg:grid lg:grid-cols-2 lg:gap-12' : 'lg:col-span-3',
                )}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-xl border border-ink-border bg-ink text-glow">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs tracking-widest text-ink-muted uppercase">
                      {pillar.number} — {pillar.name}
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">
                    {pillar.title}
                  </h3>
                  <div className="flex flex-col gap-3 leading-relaxed text-ink-muted">
                    {pillar.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-6">
                  <div>
                    <p className="font-mono text-xs tracking-widest text-ink-muted uppercase">
                      Our capabilities
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {pillar.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="rounded-full border border-ink-border px-3 py-1.5 text-sm text-ink-foreground"
                        >
                          {cap}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="#contact"
                    className="inline-flex w-fit items-center gap-1.5 rounded-md text-sm font-medium text-ink-foreground underline-offset-4 hover:text-glow hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    {pillar.cta}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
