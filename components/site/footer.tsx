import Link from 'next/link'
import { site } from '@/lib/site'
import { Logo } from './logo'

const company = [
  { label: 'About Us', href: '/#about' },
  { label: 'Our Approach', href: '/#process' },
  { label: 'Our Work', href: '/#work' },
  { label: 'Industries', href: '/#industries-title' },
  { label: 'Contact', href: '/#contact' },
]

const capabilities = ['Build', 'Intelligence', 'Growth', 'Partner'].map((n) => ({
  label: `Knaptixx ${n}`,
  href: '/#services',
}))

const linkClass =
  'rounded-sm text-sm text-ink-muted transition-colors hover:text-ink-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none'

export function Footer() {
  return (
    <footer className="border-t border-ink-border bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <Logo />
          <p className="font-mono text-xs tracking-widest text-glow uppercase">{site.tagline}</p>
          <p className="text-sm text-ink-muted">Technology. Software. Intelligence. Growth.</p>
          <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
            We help ambitious businesses build better, work smarter and move forward.
          </p>
        </div>

        <nav aria-label="Company" className="flex flex-col gap-4 lg:col-span-2">
          <h2 className="font-mono text-xs tracking-widest text-ink-foreground uppercase">Company</h2>
          <ul className="flex flex-col gap-3">
            {company.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className={linkClass}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Capabilities" className="flex flex-col gap-4 lg:col-span-2">
          <h2 className="font-mono text-xs tracking-widest text-ink-foreground uppercase">Capabilities</h2>
          <ul className="flex flex-col gap-3">
            {capabilities.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className={linkClass}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-4 lg:col-span-4">
          <h2 className="font-mono text-xs tracking-widest text-ink-foreground uppercase">Connect</h2>
          <address className="flex flex-col gap-3 not-italic">
            <p className="text-sm text-ink-muted">
              <span className="block text-ink-foreground">{site.legalName}</span>
              Registered / Corporate Office: {site.office}
            </p>
            <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a>
            <a href={site.phoneHref} className={linkClass}>{site.phone}</a>
            <a href={site.url} className={linkClass}>{site.displayUrl}</a>
          </address>
          <ul className="flex gap-4">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className={linkClass} aria-label={`${s.label} (link coming soon)`}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 text-xs text-ink-muted md:flex-row md:items-center md:justify-between lg:px-8">
          <p>Mumbai ambition. Indian roots. Global outlook.</p>
          <p>{`© ${new Date().getFullYear()} ${site.legalName}. All rights reserved.`}</p>
          <div className="flex gap-4">
            <Link href="/privacy" className={linkClass}>Privacy Policy</Link>
            <Link href="/terms" className={linkClass}>{'Terms & Conditions'}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
