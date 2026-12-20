import { ArrowRight, BrainCircuit, Code2, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

function Rise({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <div
      className={cn('animate-in fade-in slide-in-from-bottom-6 fill-mode-both duration-500 ease-out', className)}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  )
}

const chips = [
  { icon: Code2, label: 'Software & products' },
  { icon: BrainCircuit, label: 'AI & automation' },
  { icon: TrendingUp, label: 'Digital growth' },
]

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-ink pt-32 pb-20 text-ink-foreground md:pt-44 md:pb-28"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-tech-grid mask-fade-y absolute inset-0 animate-grid-drift" />
        <div className="absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_60%_60%_at_70%_0%,color-mix(in_oklab,var(--primary)_35%,transparent),transparent_70%)]" />
        <div className="absolute inset-x-0 top-24 h-px animate-scan bg-gradient-to-r from-transparent via-glow/70 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Rise>
          <p className="font-mono text-xs tracking-widest text-glow uppercase">
            {'Ideas. Technology. Real Impact.'}
          </p>
        </Rise>

        <Rise delay={0.08}>
          <h1
            id="hero-title"
            className="mt-6 max-w-5xl text-5xl leading-[1.02] font-semibold tracking-tighter text-balance sm:text-6xl lg:text-[80px]"
          >
            Business moves forward.{' '}
            <span className="text-ink-muted">We build what moves it.</span>
          </h1>
        </Rise>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <Rise delay={0.16} className="flex flex-col gap-4 lg:col-span-7">
            <p className="text-lg leading-relaxed text-pretty text-ink-foreground/90">
              Your business deserves more than disconnected services and temporary solutions.
            </p>
            <p className="text-base leading-relaxed text-pretty text-ink-muted md:text-lg">
              Knaptixx brings software, artificial intelligence and digital growth together to help
              businesses build better products, improve operations and create sustainable growth.
              From the first idea to the systems that power your business, we help you move forward.
            </p>
          </Rise>

          <Rise delay={0.24} className="flex flex-col justify-end gap-4 lg:col-span-5">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="#contact"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
              >
                {"Let's Discuss Your Business"}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="#services"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-ink-border px-6 text-sm font-medium text-ink-foreground transition-colors hover:bg-ink-surface focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
              >
                Explore Our Capabilities
              </Link>
            </div>
            <p className="text-sm text-ink-muted italic">
              Technology built around the way your business works.
            </p>
          </Rise>
        </div>

        <Rise delay={0.32}>
          <ul aria-label="What we do" className="mt-14 flex flex-wrap gap-3">
            {chips.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-ink-border bg-ink-surface/60 px-4 py-2 text-sm text-ink-foreground backdrop-blur"
              >
                <Icon className="size-4 text-glow" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </Rise>
      </div>
    </section>
  )
}
