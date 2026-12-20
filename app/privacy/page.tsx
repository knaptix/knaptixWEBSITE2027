import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${site.legalName} collects, uses and protects your information.`,
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" updated="[Insert date]">
      <section>
        <h2>1. Who we are</h2>
        <p>
          {`${site.legalName} ("Knaptixx", "we", "us") operates ${site.displayUrl}. Our registered and corporate office is in ${site.office}. This policy explains how we handle personal information when you visit our website or contact us.`}
        </p>
      </section>
      <section>
        <h2>2. Information we collect</h2>
        <ul>
          <li>Details you provide through our enquiry form or email, such as your name, work email, company and message.</li>
          <li>Basic technical information such as browser type, device and anonymised usage analytics.</li>
        </ul>
      </section>
      <section>
        <h2>3. How we use information</h2>
        <ul>
          <li>To respond to enquiries and discuss potential engagements.</li>
          <li>To deliver contracted services and communicate about ongoing projects.</li>
          <li>To improve the performance and content of our website.</li>
        </ul>
        <p>We do not sell personal information.</p>
      </section>
      <section>
        <h2>4. Confidentiality and client data</h2>
        <p>
          Business information shared with us during engagements is treated as confidential and handled
          under the terms of the applicable agreement or non-disclosure agreement.
        </p>
      </section>
      <section>
        <h2>5. Retention and security</h2>
        <p>
          We retain information only as long as needed for the purposes above or as required by law, and
          apply reasonable technical and organisational measures to protect it.
        </p>
      </section>
      <section>
        <h2>6. Your rights</h2>
        <p>
          Subject to applicable law, including India&apos;s Digital Personal Data Protection Act, 2023, you
          may request access to, correction of or deletion of your personal information.
        </p>
      </section>
      <section>
        <h2>7. Contact</h2>
        <p>
          For privacy questions, email <a href={`mailto:${site.email}`}>{site.email}</a> or call{' '}
          <a href={site.phoneHref}>{site.phone}</a>.
        </p>
      </section>
    </LegalPage>
  )
}
