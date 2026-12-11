import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, Mail } from 'lucide-react';
import { Section } from '@/components/section';
import { FounderCard } from '@/components/founder-card';
import { CaseStudyCards } from '@/components/case-study-cards';
import { pageMetadata } from '@/lib/seo';
import { businessFacts, founder, getSiteUrl, siteConfig } from '@/lib/site';

const path = '/for-agencies';
const title = 'White-Label Development Partner for Agencies';
const description =
  'Pomvix provides white-label web development, SaaS and AI engineering support for digital, SEO and design agencies. Let’s discuss a partnership.';

export const metadata: Metadata = pageMetadata(title, description, path);

const agencyTypes = [
  'SEO agencies',
  'Web design agencies',
  'Branding studios',
  'Digital marketing agencies',
  'Creative agencies',
  'Web development agencies that need additional capacity',
  'Agencies whose clients need custom software',
];

const capabilities: { name: string; text: string; href?: string }[] = [
  {
    name: 'Custom web development',
    text: 'Websites and web applications built to your client’s requirements, from marketing sites to customer portals.',
    href: '/services/web-development',
  },
  {
    name: 'Frontend development',
    text: 'Responsive, accessible interfaces in React, Next.js, and TypeScript.',
    href: '/services/web-development',
  },
  {
    name: 'Backend and API development',
    text: 'APIs, integrations, and business logic in Python with FastAPI or Django, on PostgreSQL.',
    href: '/services/backend-development',
  },
  {
    name: 'SaaS application development',
    text: 'Accounts, organizations, permissions, and multi-tenant foundations for subscription products.',
    href: '/services/saas-development',
  },
  {
    name: 'AI integrations and AI-powered applications',
    text: 'AI features built on the OpenAI API, OpenRouter, or self-hosted models, designed around a defined task.',
    href: '/services/ai-development',
  },
  {
    name: 'Technical implementation of approved designs',
    text: 'Your team owns the design; we turn approved designs into working, production-ready software.',
  },
  {
    name: 'Ongoing technical development',
    text: 'Continued development for agency projects after launch, subject to an agreed scope.',
  },
];

const steps = [
  'Your agency identifies a client project, or needs additional development capacity.',
  'You share the requirements, designs, specifications, and deadlines.',
  'Pomvix reviews the scope and proposes a technical approach.',
  'We agree the deliverables, pricing, and responsibilities.',
  'Pomvix implements the agreed work.',
  'The work is reviewed, tested, and delivered to your agency.',
  'Your agency manages the relationship with its client.',
];

const collaborationModels = [
  ['Project-based development', 'A defined project delivered against an agreed scope.'],
  [
    'Additional development capacity',
    'Development support for agency projects when your own capacity is full.',
  ],
  ['Ongoing collaboration', 'Repeated work across several client projects, agreed as it comes.'],
  [
    'A small initial pilot',
    'A small first assignment, so you can see how we work before committing to more.',
  ],
];

function jsonLd() {
  const url = getSiteUrl(path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        name: title,
        description,
        url,
        isPartOf: { '@id': `${siteConfig.url}#website` },
        about: { '@id': `${url}#service` },
        inLanguage: 'en-US',
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: 'White-label development for agencies',
        serviceType: 'White-label software development',
        description,
        provider: { '@id': `${siteConfig.url}#organization` },
        audience: {
          '@type': 'BusinessAudience',
          audienceType: 'Digital, SEO, design, branding, and marketing agencies',
        },
        areaServed: ['US', 'Western Europe'],
        url,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: 'For agencies', item: url },
        ],
      },
    ],
  };
}

export default function ForAgencies() {
  const mailto = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
    'Agency development partnership',
  )}`;
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }}
      />

      <section className="grid-bg relative overflow-hidden pt-32 pb-12 md:pt-44 md:pb-16">
        <div className="orb absolute -right-24 top-24 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="shell relative max-w-4xl">
          <p className="eyebrow mb-6">For agencies · White-label development</p>
          <h1 className="display-title text-4xl font-semibold sm:text-5xl md:text-7xl">
            Your Development Partner <span className="gradient-text">Behind the Scenes</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">
            Need reliable development capacity for your agency? Pomvix helps digital, SEO and design
            agencies deliver websites, web applications, SaaS platforms and AI-powered solutions
            without building an in-house development team.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="button button-primary">
              Discuss a Partnership <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a href="#capabilities" className="button button-ghost">
              Explore Our Capabilities
            </a>
          </div>
        </div>
      </section>

      <Section
        eyebrow="How it works in one sentence"
        title="You keep the client. We build the software."
      >
        <div className="grid gap-10 md:grid-cols-[1.15fr_.85fr]">
          <div className="space-y-5 leading-8 text-slate-400">
            <p>
              Pomvix works as a white-label development partner for agencies. Your agency maintains
              the relationship with its client, and Pomvix handles the agreed technical
              implementation behind the scenes.
            </p>
            <p>
              Pomvix is an independent software development studio, operated directly by its Founder
              &amp; Lead Engineer. You are not handing work to an outsourcing company with layers of
              account management: you work directly with the engineer responsible for the
              implementation.
            </p>
          </div>
          <aside className="card p-7">
            <h2 className="text-lg font-medium text-white">Who this is for</h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-400">
              {agencyTypes.map((type) => (
                <li className="flex gap-3" key={type}>
                  <Check className="mt-0.5 shrink-0 text-mint" size={16} aria-hidden="true" />
                  {type}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      <Section
        id="capabilities"
        eyebrow="Services for agency partners"
        title="What we can build for your clients."
        className="border-y border-white/[.06] bg-white/[.015]"
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item) => (
            <div className="card p-7" key={item.name}>
              <h3 className="text-xl">{item.name}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{item.text}</p>
              {item.href && (
                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center gap-2 text-sm text-lavender underline-offset-2 hover:underline"
                >
                  Learn more <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl leading-8 text-slate-400">
          See the{' '}
          <Link href="/technologies" className="text-lavender underline-offset-2 hover:underline">
            technologies we use
          </Link>{' '}
          and what each one is suited for. We only take on work in technologies we have real
          experience with.
        </p>
      </Section>

      <Section eyebrow="How the partnership works" title="A simple, agreed workflow.">
        <ol className="grid gap-5 md:grid-cols-2">
          {steps.map((step, index) => (
            <li className="card flex gap-5 p-6" key={step}>
              <span className="text-3xl font-light text-lavender" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="leading-7 text-slate-300">{step}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl leading-8 text-slate-400">
          Communication channels, responsibilities, and review points are agreed before each project
          starts, so both sides know who does what.
        </p>
      </Section>

      <Section
        eyebrow="White-label development"
        title="Delivered under your agency’s brand."
        className="border-y border-white/[.06] bg-white/[.015]"
      >
        <p className="max-w-3xl leading-8 text-slate-400">
          Projects can be delivered under your agency’s brand. The intended model:
        </p>
        <ul className="mt-6 max-w-3xl space-y-4 leading-8 text-slate-400">
          {[
            'Your agency owns the client relationship.',
            'Pomvix works as your technical delivery partner.',
            'Communication with the end client is handled by your agency, unless we agree otherwise.',
            'Project visibility, attribution, and branding are agreed in advance for each project.',
          ].map((item) => (
            <li className="flex gap-3" key={item}>
              <Check className="mt-2 shrink-0 text-mint" size={16} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Confidentiality" title="NDA and non-solicitation, agreed upfront.">
        <p className="max-w-3xl leading-8 text-slate-400">
          We understand that agencies need to protect their client relationships. NDA and
          non-solicitation arrangements can be discussed and agreed before a partnership starts, so
          the terms are clear from the beginning.
        </p>
      </Section>

      <Section
        eyebrow="Flexible collaboration"
        title="Ways we can work together."
        className="border-y border-white/[.06] bg-white/[.015]"
      >
        <p className="max-w-3xl leading-8 text-slate-400">
          These are options to discuss, not fixed packages. Scope and pricing are agreed
          individually for each project.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {collaborationModels.map(([name, text]) => (
            <div className="card p-7" key={name}>
              <h3 className="text-xl">{name}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl leading-8 text-slate-400">
          If you have not worked with us before, a small pilot assignment is a practical way to
          evaluate the collaboration.
        </p>
      </Section>

      <Section eyebrow="Who you work with" title="The engineer behind the work.">
        <FounderCard showAboutLink>
          <p>
            {founder.name} founded Pomvix and leads every project directly. He has{' '}
            {founder.experience} of experience in commercial software development, across front
            ends, backends, and the systems that connect them.
          </p>
          <p>
            We work with agencies in {businessFacts.markets}, invoice in {businessFacts.currencies},
            and reply {businessFacts.responseTime}.
          </p>
        </FounderCard>
      </Section>

      <Section
        eyebrow="Our work"
        title="An example of what we build."
        className="border-y border-white/[.06] bg-white/[.015]"
      >
        <p className="max-w-3xl leading-8 text-slate-400">
          Gadgeto is Pomvix’s own e-commerce platform, built independently and not for a client. It
          shows the kind of engineering we deliver: supplier imports, catalog normalization, and
          multi-channel exports behind a live Next.js storefront.
        </p>
        <CaseStudyCards />
      </Section>

      <section className="shell pb-24 pt-6 md:pb-28 md:pt-10">
        <div className="card relative overflow-hidden p-10 md:p-16">
          <div className="orb absolute -right-10 -top-20 h-72 w-72 rounded-full bg-indigo-400/10 blur-3xl" />
          <div className="relative max-w-2xl">
            <p className="eyebrow mb-5">Agency partnerships</p>
            <h2 className="display-title text-3xl md:text-5xl">
              Have a project that needs development support?
            </h2>
            <p className="mt-6 leading-7 text-slate-400">
              Let’s discuss how Pomvix can help your agency deliver more projects without increasing
              its internal development workload.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="button button-primary">
                Start a Conversation <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a href={mailto} className="button button-ghost">
                <Mail size={15} aria-hidden="true" /> {siteConfig.contactEmail}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
