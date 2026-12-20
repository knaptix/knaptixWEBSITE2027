'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

const slides = [1, 2, 3].map((n) => ({
  id: n,
  quote: `[Placeholder testimonial ${n} — replace with an approved client quote, used with written permission.]`,
  name: '[Client name]',
  role: '[Role, Company]',
}))

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  const go = (dir: number) => setIndex((i) => (i + dir + slides.length) % slides.length)
  const slide = slides[index]

  return (
    <section aria-labelledby="testimonials-title" className="border-y bg-card py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          id="testimonials-title"
          eyebrow="10 / Testimonials"
          title="What our clients say."
        />

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          className="mt-12 grid gap-8 rounded-2xl border border-dashed bg-background p-8 md:grid-cols-12 md:p-12"
        >
          <Quote className="size-10 text-primary md:col-span-1" aria-hidden="true" />
          <div className="min-h-48 md:col-span-11" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure
                key={slide.id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${slides.length}`}
              >
                <blockquote className="font-heading text-2xl leading-snug font-medium tracking-tight text-balance text-muted-foreground md:text-3xl">
                  {slide.quote}
                </blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-medium text-foreground">{slide.name}</span>
                  <span className="text-muted-foreground"> · {slide.role}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between md:col-span-12">
            <div className="flex gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-current={i === index}
                  className={cn(
                    'h-1.5 rounded-full transition-all focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                    i === index ? 'w-8 bg-primary' : 'w-4 bg-border hover:bg-muted-foreground/40',
                  )}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="grid size-11 place-items-center rounded-full border bg-card text-foreground hover:border-primary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="grid size-11 place-items-center rounded-full border bg-card text-foreground hover:border-primary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
