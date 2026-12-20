import {
  Building2,
  Cpu,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Plane,
  ShoppingBag,
} from 'lucide-react'
import { industries } from '@/lib/site'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const icons = [Building2, GraduationCap, Plane, HeartPulse, ShoppingBag, Landmark, Factory, Cpu]

const stackGroups = ['Frontend', 'Backend', 'Mobile', 'AI & Data', 'Cloud & DevOps', 'Marketing']

export function Industries() {
  return (
    <section
      aria-labelledby="industries-title"
      className="relative isolate overflow-hidden bg-ink py-24 text-ink-foreground md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          id="industries-title"
          tone="dark"
          eyebrow="05 / Industries"
          title="Different industries. Different problems. Thoughtful technology."
          lead="We work towards understanding the unique requirements of the industries we serve."
        />

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => {
            const Icon = icons[i]
            return (
              <Reveal
                as="li"
                key={ind.title}
                delay={(i % 4) * 0.08}
                className="group flex flex-col gap-4 rounded-2xl border border-ink-border bg-ink-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-glow/50"
              >
                <Icon className="size-6 text-glow" aria-hidden="true" />
                <h3 className="text-lg font-semibold tracking-tight">{ind.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{ind.body}</p>
              </Reveal>
            )
          })}
        </ul>

        <div className="mt-20 border-t border-ink-border pt-12">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <h3 className="font-mono text-xs tracking-widest text-glow uppercase">Technology stack</h3>
            <p className="text-sm text-ink-muted">
              Placeholder — add the technologies your team actively delivers with.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {stackGroups.map((group) => (
              <li
                key={group}
                className="flex flex-col gap-3 rounded-xl border border-dashed border-ink-border p-5"
              >
                <span className="text-sm font-medium">{group}</span>
                <span className="font-mono text-xs text-ink-muted">[Add tools]</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
