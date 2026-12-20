'use client'

import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { industries, pillars, processSteps } from '@/lib/site'

const capabilityCount = pillars.reduce((sum, p) => sum + p.capabilities.length, 0)

const stats = [
  { value: pillars.length, label: 'Connected capabilities' },
  { value: capabilityCount, label: 'Specialist services' },
  { value: industries.length, label: 'Priority industries' },
  { value: processSteps.length, label: 'Step delivery process' },
]

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setDisplay(value)
      return
    }
    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, value])

  return (
    <span ref={ref} className="tabular-nums">
      {display.toString().padStart(2, '0')}
    </span>
  )
}

export function Stats() {
  return (
    <section aria-label="Knaptixx at a glance" className="border-b bg-background">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col-reverse gap-2 border-l py-10 pl-6 ${i % 2 === 0 ? 'border-l-0 pl-0 lg:border-l lg:pl-6' : ''} ${i === 0 ? 'lg:border-l-0 lg:pl-0' : ''}`}
          >
            <dt className="text-sm text-muted-foreground">{stat.label}</dt>
            <dd className="font-heading text-5xl font-semibold tracking-tighter text-foreground md:text-6xl">
              <Counter value={stat.value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
