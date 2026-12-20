import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const pains = [
  'Operations become complicated.',
  'Manual processes consume time.',
  'Digital products need improvement.',
  'Customer acquisition becomes harder.',
]

export function Philosophy() {
  return (
    <section aria-labelledby="philosophy-title" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-7">
          <SectionHeading
            id="philosophy-title"
            eyebrow="01 / Philosophy"
            title="We don't believe in selling technology. We believe in solving business problems."
          />
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              {"Every business reaches a point where the way it works today isn't enough for where it wants to go tomorrow."}
            </p>
            <p>
              {"The answer isn't always another tool, another agency or another platform. Sometimes, it's about bringing everything together."}
            </p>
            <p>
              At Knaptixx, we look beyond individual requirements to understand the bigger picture. We
              combine technology, intelligence and growth to create solutions that make businesses work
              better.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col justify-end gap-6 lg:col-span-5">
          <ul className="flex flex-col divide-y rounded-2xl border bg-card">
            {pains.map((pain, i) => (
              <Reveal as="li" key={pain} delay={i * 0.08} className="flex items-center gap-4 px-6 py-5">
                <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
                <span className="text-foreground">{pain}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.3}>
            <p className="font-heading text-xl font-semibold tracking-tight text-balance text-foreground">
              Less fragmentation. Better systems. Stronger businesses.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
