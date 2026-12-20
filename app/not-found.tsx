import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Logo } from '@/components/site/logo'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <main
      id="main"
      className="relative isolate flex min-h-svh flex-col bg-ink px-6 py-8 text-ink-foreground"
    >
      <div aria-hidden="true" className="bg-tech-grid mask-fade-y absolute inset-0 -z-10" />
      <Logo />
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6">
        <p className="font-mono text-xs tracking-widest text-glow uppercase">Error 404</p>
        <h1 className="text-5xl font-semibold tracking-tighter text-balance md:text-7xl">
          This page has moved on.
        </h1>
        <p className="max-w-lg text-lg leading-relaxed text-ink-muted">
          {"The page you're looking for doesn't exist or has been relocated. Let's get you back to something useful."}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>
          <Link
            href="/#contact"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-ink-border px-6 text-sm font-medium hover:bg-ink-surface focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
          >
            Contact us
          </Link>
        </div>
      </div>
    </main>
  )
}
