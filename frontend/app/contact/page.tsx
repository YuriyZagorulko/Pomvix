import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { ContactForm } from '@/components/contact-form';
import { businessFacts, siteConfig } from '@/lib/site';
import { pageJsonLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  'Contact',
  'Contact Pomvix about a custom software, AI, SaaS, MVP, web, or backend project, or an agency partnership. We reply within one business day.',
  '/contact',
);

export default function Contact() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            pageJsonLd('Contact Pomvix', String(metadata.description), '/contact', 'ContactPage'),
          ),
        }}
      />
      <PageHero
        eyebrow="Start a conversation"
        title="Discuss your project."
        description="Tell us what you’re building, what’s getting in the way, or where you want to go. A rough description is enough to start a useful conversation."
      />
      <section className="shell grid gap-12 pb-24 pt-4 md:grid-cols-[1.1fr_.7fr] md:pb-28">
        <ContactForm />
        <aside className="space-y-10 py-4" aria-label="Contact details and next steps">
          <div>
            <Mail className="text-mint" size={21} aria-hidden="true" />
            <h2 className="mt-5 text-lg font-medium">Email</h2>
            <a className="mt-2 block text-slate-400" href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
          </div>
          <div>
            <h2 className="text-lg font-medium">What to include</h2>
            <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-400">
              <li>— What you want the software to do, and for whom</li>
              <li>— The systems or tools you use today</li>
              <li>— Any timing or budget constraints you already know</li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-medium">What happens next</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              We reply {businessFacts.responseTime}. If the project is a good fit, we arrange a call
              to understand the details, then agree the scope, deliverables, and pricing before any
              work starts.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-medium">Agencies</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Looking for a white-label development partner? See{' '}
              <Link
                href="/for-agencies"
                className="text-lavender underline-offset-2 hover:underline"
              >
                how Pomvix works with agencies
              </Link>
              , then use the same form or email.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
