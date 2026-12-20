import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  lead?: string
  id?: string
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  tone = 'light',
  align = 'left',
  className,
}: SectionHeadingProps) {
  const dark = tone === 'dark'
  return (
    <Reveal
      className={cn(
        'flex max-w-3xl flex-col gap-4',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <p
        className={cn(
          'font-mono text-xs tracking-widest uppercase',
          dark ? 'text-glow' : 'text-primary',
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          'text-3xl leading-tight font-semibold tracking-tight text-balance md:text-5xl',
          dark ? 'text-ink-foreground' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            'text-base leading-relaxed text-pretty md:text-lg',
            dark ? 'text-ink-muted' : 'text-muted-foreground',
          )}
        >
          {lead}
        </p>
      ) : null}
    </Reveal>
  )
}
