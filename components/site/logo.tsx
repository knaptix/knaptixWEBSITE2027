import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  return (
    <Link
      href="/"
      aria-label="Knaptixx home"
      className={cn(
        'group inline-flex items-center gap-2 rounded-md font-heading text-lg font-bold tracking-tight focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
        tone === 'dark' ? 'text-ink-foreground' : 'text-foreground',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="grid size-7 place-items-center rounded-md bg-primary font-mono text-xs font-bold text-primary-foreground transition-transform group-hover:rotate-6"
      >
        K
      </span>
      <span>
        KNAPTI<span className="text-primary">XX</span>
      </span>
    </Link>
  )
}
