import { commitments } from '@/lib/site'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Commitment() {
  return (
    <section aria-labelledby="commitment-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          id="commitment-title"
          eyebrow="09 / The Knaptixx commitment"
          title="We want to be remembered for how we work, not just what we deliver."
          lead="Technology partnerships should be built on trust, communication and accountability. That's why we want every engagement to follow a consistent client experience."
        />
        <ul className="mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {commitments.map((c, i) => (
            <Reveal as="li" key={c.title} delay={(i % 3) * 0.08} className="flex flex-col gap-3 border-t-2 border-foreground pt-5">
              <h3 className="text-lg font-semibold tracking-tight text-foreground">{c.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{c.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
