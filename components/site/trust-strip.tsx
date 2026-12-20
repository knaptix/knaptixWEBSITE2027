'use client'

import { Pause, Play } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const slots = Array.from({ length: 8 }, (_, i) => i + 1)

export function TrustStrip() {
  const [paused, setPaused] = useState(false)

  return (
    <section aria-labelledby="trust-title" className="border-b bg-card py-12">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 lg:px-8">
        <h2 id="trust-title" className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Trusted by
        </h2>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex items-center gap-2 rounded-md px-2 py-1 font-mono text-xs text-muted-foreground hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          {paused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
          {paused ? 'Play' : 'Pause'}
          <span className="sr-only"> logo carousel</span>
        </button>
      </div>

      <div className="group mask-fade-x mt-8 overflow-hidden">
        <ul
          className={cn(
            'flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]',
            paused && '[animation-play-state:paused]',
          )}
        >
          {[...slots, ...slots].map((n, i) => (
            <li
              key={i}
              aria-hidden={i >= slots.length}
              className="flex h-16 w-44 shrink-0 items-center justify-center rounded-lg border border-dashed bg-background font-mono text-xs text-muted-foreground"
            >
              [Client logo {n}]
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto mt-6 max-w-7xl px-6 text-xs text-muted-foreground lg:px-8">
        Placeholder slots — replace with approved client logos only.
      </p>
    </section>
  )
}
