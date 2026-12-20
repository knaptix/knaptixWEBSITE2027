import { CalendarCheck, Check, Headset, MessagesSquare, ShieldCheck } from 'lucide-react'
import { differencePoints, reliability } from '@/lib/site'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const reliabilityIcons = [ShieldCheck, MessagesSquare, CalendarCheck, Headset]

export function Difference() {
  return (
    <section aria-labelledby="difference-title" className="bg-card py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              id="difference-title"
              eyebrow="03 / Why Knaptixx"
              title="Your business doesn't operate in silos. Neither should your technology partner."
            />
            <Reveal delay={0.1} className="mt-8 flex flex-col gap-4 leading-relaxed text-muted-foreground md:text-lg">
              <p>Most businesses work with multiple vendors for development, automation and marketing.</p>
              <p>
                {"The result can be disconnected systems, repeated communication and solutions that don't work together."}
              </p>
              <p className="font-medium text-foreground">Knaptixx takes a connected approach.</p>
            </Reveal>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6">
            <Reveal className="rounded-2xl bg-ink p-8 text-ink-foreground">
              <p className="font-heading text-xl font-semibold tracking-tight text-balance">
                One understanding of your business. Multiple capabilities working together.
              </p>
              <ul className="mt-6 flex flex-col gap-4">
                {differencePoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-ink-muted">
                    <Check className="mt-0.5 size-5 shrink-0 text-glow" aria-hidden="true" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="leading-relaxed text-muted-foreground">
                We want to become a technology partner that understands your business as it grows.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 border-t pt-12">
          <h3 className="font-mono text-xs tracking-widest text-primary uppercase">
            Security & reliability
          </h3>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reliability.map((item, i) => {
              const Icon = reliabilityIcons[i]
              return (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={i * 0.08}
                  className="flex flex-col gap-3 rounded-2xl border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                >
                  <Icon className="size-6 text-primary" aria-hidden="true" />
                  <p className="font-heading text-lg font-semibold text-foreground">{item.title}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
