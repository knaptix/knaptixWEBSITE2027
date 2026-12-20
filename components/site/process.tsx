'use client'

import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { processSteps } from '@/lib/site'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Process() {
  const listRef = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 60%'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <section id="process" aria-labelledby="process-title" className="bg-card py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="process-title"
              eyebrow="07 / Process"
              title="A better outcome starts with a better understanding."
              lead="We believe good execution begins well before development or implementation."
            />
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-[19px] w-px bg-border">
            <motion.div
              className="h-full w-full origin-top bg-primary"
              style={{ scaleY: reduce ? 1 : progress }}
            />
          </div>
        <ol ref={listRef} className="relative flex flex-col gap-12">
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={0.05} className="relative flex gap-6 pl-0">
              <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border-2 border-primary bg-card font-mono text-sm font-medium text-primary">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-2 pt-1.5">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground">{step.title}</h3>
                <p className="max-w-lg leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        </div>
      </div>
    </section>
  )
}
