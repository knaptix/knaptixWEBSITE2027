import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: `Terms governing use of the ${site.legalName} website.`,
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <LegalPage eyebrow="Legal" title="Terms & Conditions" updated="[Insert date]">
      <section>
        <h2>1. Acceptance</h2>
        <p>
          {`By using ${site.displayUrl}, you agree to these terms. If you do not agree, please do not use the website.`}
        </p>
      </section>
      <section>
        <h2>2. Use of the website</h2>
        <p>
          Content on this website is provided for general information about our services. You agree not
          to misuse the website or attempt to interfere with its operation.
        </p>
      </section>
      <section>
        <h2>3. Services and engagements</h2>
        <p>
          Any project, retainer or partnership is governed by a separate written agreement that defines
          scope, deliverables, timelines, fees and responsibilities. Nothing on this website constitutes
          a binding offer.
        </p>
      </section>
      <section>
        <h2>4. Intellectual property</h2>
        <p>
          {`The Knaptixx name, logo and website content are the property of ${site.legalName} unless stated otherwise, and may not be reused without permission.`}
        </p>
      </section>
      <section>
        <h2>5. Limitation of liability</h2>
        <p>
          The website is provided &quot;as is&quot;. To the extent permitted by law, we are not liable
          for losses arising from use of, or reliance on, information on this website.
        </p>
      </section>
      <section>
        <h2>6. Governing law</h2>
        <p>These terms are governed by the laws of India, with courts in Pune, Maharashtra having jurisdiction.</p>
      </section>
      <section>
        <h2>7. Contact</h2>
        <p>
          Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </section>
    </LegalPage>
  )
}
