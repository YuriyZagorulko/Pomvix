import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Hero } from '@/components/hero';
import { Section } from '@/components/section';
import { ServiceCards } from '@/components/cards';
import { CaseStudyCards } from '@/components/case-study-cards';
import { FounderCard } from '@/components/founder-card';
import { pageJsonLd, pageMetadata, withAbsoluteTitle } from '@/lib/seo';
import { businessFacts } from '@/lib/site';

const pageTitle = 'Custom Software Development for Your Business';
const pageDescription =
  'Pomvix is a software development studio building custom web applications, SaaS platforms, and AI-powered features for businesses in the US and Western Europe.';

export const metadata = withAbsoluteTitle(
  pageMetadata(pageTitle, pageDescription, '/'),
  `${pageTitle} — Pomvix`,
);

const workingPrinciples = [
  [
    'Scope before code',
    'Every project starts with a clear written scope: the users, the workflow, the systems involved, and what the first release must do.',
  ],
  [
    'Working software, reviewed regularly',
    'You review working builds on a schedule agreed for your project, so decisions are made with something real in front of you.',
  ],
  [
    'Built to continue',
    'Architecture stays as simple as the product allows, with documented decisions, so the next release builds on the first one.',
  ],
  [
    'Direct technical communication',
    'You discuss the product, architecture, and trade-offs directly with the engineer responsible for building it.',
  ],
];

const technologyLines = [
  ['React & Next.js', 'fast, search-friendly web interfaces and admin panels'],
  ['Python, FastAPI & Django', 'reliable APIs, integrations, and business logic'],
  ['PostgreSQL, Redis & Celery', 'dependable data and background processing'],
  ['OpenAI API, OpenRouter & Ollama', 'AI features with hosted or self-hosted models'],
];

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageJsonLd(pageTitle, pageDescription, '/')),
        }}
      />
      <Hero />
      <Section eyebrow="What we build" title="Custom software development services.">
        <p className="max-w-3xl leading-8 text-slate-400">
          Pomvix builds software for businesses whose work does not fit an off-the-shelf tool: web
          applications, SaaS products, first releases for new ideas, AI-powered features, and the
          backend systems that connect them.
        </p>
        <ServiceCards />
      </Section>
      <Section
        eyebrow="How projects work"
        title="Clear scope, visible progress, software you can build on."
        className="border-y border-white/[.06] bg-white/[.015]"
      >
        <div className="grid gap-5 md:grid-cols-2">
          {workingPrinciples.map(([title, text], index) => (
            <div className="card p-7" key={title}>
              <span className="text-4xl font-light text-lavender" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-6 text-xl">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
            </div>
          ))}
        </div>
        <Link href="/process" className="button button-ghost mt-8">
          See the development process <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </Section>
      <Section eyebrow="Our own product" title="Gadgeto: an e-commerce platform we built.">
        <p className="max-w-3xl leading-8 text-slate-400">
          Gadgeto is Pomvix’s own electronics e-commerce project, not a client engagement. It shows
          the kind of system we build: supplier catalog imports, data normalization, marketplace and
          product-feed exports, and a live Next.js storefront on a FastAPI, Celery, and PostgreSQL
          backend.
        </p>
        <CaseStudyCards />
      </Section>
      <Section
        eyebrow="Technology"
        title="Proven technology, chosen for what it does for you."
        className="border-y border-white/[.06] bg-white/[.015]"
      >
        <ul className="grid gap-4 md:grid-cols-2">
          {technologyLines.map(([name, benefit]) => (
            <li className="card p-6 leading-7 text-slate-400" key={name}>
              <strong className="font-medium text-white">{name}</strong> — {benefit}
            </li>
          ))}
        </ul>
        <Link href="/technologies" className="button button-ghost mt-8">
          See all technologies and when we use them <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </Section>
      <Section eyebrow="Who builds your software" title="An independent studio, led directly.">
        <p className="mb-10 max-w-3xl leading-8 text-slate-400">
          Pomvix is an independent software development studio operated directly by its Founder
          &amp; Lead Engineer. We work with businesses in {businessFacts.markets}.
        </p>
        <FounderCard showAboutLink />
      </Section>
      <Section
        eyebrow="For agencies"
        title="Development support for digital, SEO and design agencies."
        className="border-y border-white/[.06] bg-white/[.015]"
      >
        <p className="max-w-3xl leading-8 text-slate-400">
          Agencies can bring Pomvix in as a white-label development partner: you keep the client
          relationship, and we handle the agreed technical work behind the scenes.
        </p>
        <Link href="/for-agencies" className="button button-ghost mt-8">
          Development partner for agencies <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </Section>
      <section className="shell pb-24 pt-6 md:pb-28 md:pt-10">
        <div className="card relative overflow-hidden p-10 md:p-16">
          <div className="orb absolute -right-10 -top-20 h-72 w-72 rounded-full bg-indigo-400/10 blur-3xl" />
          <div className="relative max-w-2xl">
            <p className="eyebrow mb-5">Start a conversation</p>
            <h2 className="display-title text-4xl md:text-6xl">
              Tell us what you need to <span className="gradient-text">build.</span>
            </h2>
            <p className="mt-6 max-w-lg leading-7 text-slate-400">
              Describe the goal, the users, and your current systems. We reply{' '}
              {businessFacts.responseTime}.
            </p>
            <Link href="/contact" className="button button-primary mt-8">
              Discuss your project <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
