import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/section';
import { PageHero } from '@/components/page-hero';
import { ServiceCards } from '@/components/cards';
import { pageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  ...pageMetadata(
    'Custom Software Development Services',
    'Custom software development services from Pomvix: AI, SaaS, MVP, web application, and backend development for businesses in the US and Western Europe.',
    '/services',
  ),
};

export default function Services() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebPage',
                '@id': `${siteConfig.url}/services#page`,
                name: 'Custom Software Development Services',
                url: `${siteConfig.url}/services`,
                description: metadata.description,
                // Reference the canonical WebSite entity so this page joins the same graph.
                isPartOf: { '@id': `${siteConfig.url}#website` },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Services',
                    item: `${siteConfig.url}/services`,
                  },
                ],
              },
            ],
          }),
        }}
      />
      <PageHero
        eyebrow="Our services"
        title="Custom software development services."
        description="Pomvix helps businesses in the United States and Western Europe plan, build, and improve software that has a clear job to do. Explore the service that fits your next step."
      />
      <Section eyebrow="How we can help" title="Choose a focused capability for your product.">
        <ServiceCards
          fullTitles
          finalCard={{
            href: '/contact',
            title: 'Not sure where to start?',
            text: 'Describe what you need, and we will suggest the right starting point. We reply within one business day.',
            cta: 'Discuss your project',
          }}
        />
      </Section>
      <Section
        eyebrow="Which service fits"
        title="Start from your situation."
        className="border-y border-white/[.06] bg-white/[.015]"
      >
        <ul className="max-w-4xl space-y-4 leading-8 text-slate-400">
          {[
            [
              'You have a new product idea to test with real users',
              'mvp-development',
              'MVP development',
            ],
            [
              'You are building or improving a subscription product for many customers',
              'saas-development',
              'SaaS development',
            ],
            [
              'Your team relies on spreadsheets, email, or tools that do not fit your workflow',
              'web-development',
              'Custom web development',
            ],
            [
              'You need an API, integration, data pipeline, or background processing',
              'backend-development',
              'Backend development',
            ],
            [
              'You want to add a specific AI capability to a product or internal workflow',
              'ai-development',
              'AI development',
            ],
          ].map(([situation, slug, label]) => (
            <li key={slug}>
              {situation} →{' '}
              <Link
                href={`/services/${slug}`}
                className="text-lavender underline-offset-2 hover:underline"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl leading-8 text-slate-400">
          Every project starts with an agreed scope; see the{' '}
          <Link href="/process" className="text-lavender underline-offset-2 hover:underline">
            development process
          </Link>{' '}
          and the{' '}
          <Link href="/technologies" className="text-lavender underline-offset-2 hover:underline">
            technologies we use
          </Link>
          . Agencies looking for development capacity can read about{' '}
          <Link href="/for-agencies" className="text-lavender underline-offset-2 hover:underline">
            white-label development for agencies
          </Link>
          .
        </p>
      </Section>
      <section className="shell pb-24 pt-6 md:pb-28 md:pt-10">
        <div className="card relative overflow-hidden p-10 md:p-16">
          <div className="orb absolute -right-10 -top-20 h-72 w-72 rounded-full bg-indigo-400/10 blur-3xl" />
          <div className="relative max-w-2xl">
            <p className="eyebrow mb-5">Start a conversation</p>
            <h2 className="display-title text-4xl md:text-6xl">
              Let’s find the clearest way forward.
            </h2>
            <p className="mt-6 max-w-lg leading-7 text-slate-400">
              Tell us what you’re building and what is getting in the way. We reply within one
              business day.
            </p>
            <Link href="/contact" className="button button-primary mt-8">
              Start a conversation <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
