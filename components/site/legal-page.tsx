import type { ReactNode } from 'react'
import { Footer } from './footer'
import { Navbar } from './navbar'

export function LegalPage({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string
  title: string
  updated: string
  children: ReactNode
}) {
  return (
    <>
      <Navbar />
      <main id="main">
        <header className="bg-ink pt-36 pb-16 text-ink-foreground">
          <div className="mx-auto max-w-3xl px-6">
            <p className="font-mono text-xs tracking-widest text-glow uppercase">{eyebrow}</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">{title}</h1>
            <p className="mt-4 text-sm text-ink-muted">Last updated: {updated}</p>
          </div>
        </header>
        <article className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-16 leading-relaxed text-muted-foreground [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_li]:ml-5 [&_li]:list-disc [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2 [&_p+p]:mt-3 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4">
          <p className="rounded-xl border border-dashed bg-card p-4 text-sm">
            Template notice: this document is a starting draft and must be reviewed by qualified legal
            counsel before publication.
          </p>
          {children}
        </article>
      </main>
      <Footer />
    </>
  )
}
