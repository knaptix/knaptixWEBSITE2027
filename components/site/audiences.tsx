import { audiences } from '@/lib/site'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Audiences() {
  return (
    <section aria-labelledby="audiences-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          id="audiences-title"
          eyebrow="04 / Who we work with"
          title="Built for businesses at every stage of ambition."
          lead="Different businesses have different requirements. Our approach adapts to where you are and where you want to go."
        />
        <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a, i) => (
            <Reveal
              as="li"
              key={a.title}
              delay={i * 0.08}
              className="flex flex-col gap-4 bg-card p-8"
            >
              <div aria-hidden="true" className="flex gap-1">
                {Array.from({ length: 4 }, (_, j) => (
                  <span
                    key={j}
                    className={`h-1.5 w-6 rounded-full ${j <= i ? 'bg-primary' : 'bg-border'}`}
                  />
                ))}
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-balance text-foreground">{a.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{a.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
