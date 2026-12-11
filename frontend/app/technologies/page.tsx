import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { pageJsonLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  'Technologies: Next.js, FastAPI, Django & PostgreSQL',
  'The technologies Pomvix uses to build custom software and when each fits: React, Next.js, TypeScript, Python, FastAPI, Django, PostgreSQL, Docker, AWS, and AI APIs.',
  '/technologies',
);

type Evidence = { label: string; href: string };

type Technology = {
  name: string;
  usedFor: string;
  whenItFits: string;
  benefit: string;
  /** Only verifiable public examples. Leave empty rather than inventing one. */
  examples: Evidence[];
};

const gadgeto: Evidence = { label: 'Gadgeto case study', href: '/case-studies/gadgeto' };
const thisSite: Evidence = { label: 'This website', href: '/about' };

const groups: { name: string; intro: string; items: Technology[] }[] = [
  {
    name: 'Front end',
    intro: 'The parts of the product people see and use.',
    items: [
      {
        name: 'React',
        usedFor: 'Interactive interfaces, admin panels, and dashboards.',
        whenItFits: 'Any web application with forms, filters, workflows, or live updates.',
        benefit: 'Responsive interfaces built from reusable, maintainable components.',
        examples: [gadgeto, thisSite],
      },
      {
        name: 'Next.js',
        usedFor: 'Customer-facing web applications, storefronts, and marketing sites.',
        whenItFits:
          'Products where public pages must load fast and be found in search, alongside logged-in application screens.',
        benefit: 'Fast, search-friendly pages and application screens in one codebase.',
        examples: [gadgeto, thisSite],
      },
      {
        name: 'TypeScript',
        usedFor: 'Front-end and application code.',
        whenItFits: 'Every project that will be maintained and extended after launch.',
        benefit: 'Fewer bugs reaching production and safer changes over time.',
        examples: [gadgeto, thisSite],
      },
    ],
  },
  {
    name: 'Backend and data',
    intro: 'The business logic, APIs, and data behind the interface.',
    items: [
      {
        name: 'Python',
        usedFor: 'Backends, integrations, data processing, and AI services.',
        whenItFits: 'Business logic, data-heavy work, and anything that connects to AI models.',
        benefit: 'A mature ecosystem for data, integrations, and AI work.',
        examples: [gadgeto, thisSite],
      },
      {
        name: 'FastAPI',
        usedFor: 'APIs and integration services.',
        whenItFits:
          'API-first products, services consumed by a separate front end, and integrations with other systems.',
        benefit: 'Typed, validated, self-documenting APIs with strong performance.',
        examples: [gadgeto, thisSite],
      },
      {
        name: 'Django',
        usedFor: 'Web applications and backends that need a built-in admin, ORM, and conventions.',
        whenItFits:
          'Admin-heavy and data-heavy products, internal tools, and projects that benefit from Django’s batteries-included structure.',
        benefit: 'Faster delivery of back-office features with a well-established framework.',
        examples: [],
      },
      {
        name: 'PostgreSQL',
        usedFor: 'The main application database.',
        whenItFits:
          'Almost every product: relational data, reporting, full-text search, and multi-tenant data separation.',
        benefit: 'Reliable, consistent data with room to grow.',
        examples: [gadgeto, thisSite],
      },
      {
        name: 'Redis',
        usedFor: 'Caching, job queues, and short-lived state.',
        whenItFits: 'Products with background jobs, rate limits, or frequently read data.',
        benefit: 'Faster responses and a dependable queue for background work.',
        examples: [gadgeto],
      },
      {
        name: 'Celery',
        usedFor: 'Background jobs and scheduled tasks such as imports, exports, and syncs.',
        whenItFits: 'Long-running or scheduled work that should not run inside a web request.',
        benefit: 'Long tasks run reliably without slowing down the website.',
        examples: [gadgeto],
      },
    ],
  },
  {
    name: 'Delivery and infrastructure',
    intro: 'How software is built, released, and operated.',
    items: [
      {
        name: 'Docker',
        usedFor: 'Packaging every service the same way in development and production.',
        whenItFits: 'Every deployed project.',
        benefit: 'Predictable environments and repeatable deployments.',
        examples: [gadgeto, thisSite],
      },
      {
        name: 'CI/CD',
        usedFor: 'Automated tests, builds, and deployments.',
        whenItFits: 'Any product that will receive regular updates after launch.',
        benefit: 'Repeatable, predictable releases with fewer manual steps.',
        examples: [],
      },
      {
        name: 'Coolify',
        usedFor: 'Self-hosted deployment and service management.',
        whenItFits:
          'Products that run well on a dedicated server and benefit from simple, low-cost operations.',
        benefit: 'Straightforward operations without heavy platform lock-in.',
        examples: [gadgeto],
      },
      {
        name: 'AWS',
        usedFor: 'Cloud hosting and managed services.',
        whenItFits:
          'Projects that need managed cloud services, or that already run on AWS infrastructure.',
        benefit: 'Infrastructure that can grow with the product when it is needed.',
        examples: [],
      },
    ],
  },
  {
    name: 'AI',
    intro: 'Model providers used to build AI-powered features.',
    items: [
      {
        name: 'OpenAI API',
        usedFor: 'AI features: text generation, extraction, classification, and assistants.',
        whenItFits: 'Features that need strong general-purpose language models.',
        benefit: 'Capable models without the cost of training your own.',
        examples: [],
      },
      {
        name: 'OpenRouter',
        usedFor: 'Access to models from several providers through one API.',
        whenItFits: 'Products that need to compare models or switch providers on cost or quality.',
        benefit: 'Provider flexibility and less dependence on a single vendor.',
        examples: [],
      },
      {
        name: 'Ollama',
        usedFor: 'Running open models on your own servers or locally.',
        whenItFits:
          'Cases where data should not leave your infrastructure, or usage costs must stay predictable.',
        benefit: 'An option to keep sensitive data off third-party APIs.',
        examples: [],
      },
    ],
  },
  {
    name: 'Architecture',
    intro: 'Design patterns that shape how a product is structured.',
    items: [
      {
        name: 'Multi-tenant SaaS architecture',
        usedFor:
          'Products that serve many customer organizations, each with its own users, roles, and data.',
        whenItFits: 'SaaS products and customer portals used by more than one organization.',
        benefit: 'One product serving many customers safely, with their data kept separate.',
        examples: [],
      },
    ],
  },
];

export default function Technologies() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            pageJsonLd('Technologies', String(metadata.description), '/technologies'),
          ),
        }}
      />
      <PageHero
        eyebrow="Technologies"
        title="Technologies we use, and why."
        description="Each technology below is one we have real experience with. For each, we explain what it is used for, when it fits, and what it means for you. Where we can show public work, we link to it."
      />
      {groups.map((group, groupIndex) => (
        <Section
          key={group.name}
          eyebrow={group.intro}
          title={group.name}
          className={groupIndex % 2 === 1 ? 'border-y border-white/[.06] bg-white/[.015]' : ''}
        >
          <div
            className={`mt-6 grid gap-5 ${
              // Pick the column count that leaves no orphan card in the last row.
              group.items.length === 1
                ? 'max-w-2xl'
                : group.items.length % 3 === 0
                  ? 'md:grid-cols-2 lg:grid-cols-3'
                  : 'md:grid-cols-2'
            }`}
          >
            {group.items.map((tech) => (
              <article className="card p-7" key={tech.name}>
                <h3 className="text-xl font-medium text-white">{tech.name}</h3>
                <dl className="mt-5 space-y-4 text-sm leading-7">
                  <div>
                    <dt className="text-slate-500">What we use it for</dt>
                    <dd className="text-slate-300">{tech.usedFor}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">When it fits</dt>
                    <dd className="text-slate-300">{tech.whenItFits}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">What it means for you</dt>
                    <dd className="text-slate-300">{tech.benefit}</dd>
                  </div>
                  {tech.examples.length > 0 && (
                    <div>
                      <dt className="text-slate-500">Where you can see it</dt>
                      <dd className="flex flex-wrap gap-x-4 text-slate-300">
                        {tech.examples.map((example) => (
                          <Link
                            key={example.label}
                            href={example.href}
                            className="text-lavender underline-offset-2 hover:underline"
                          >
                            {example.label}
                          </Link>
                        ))}
                      </dd>
                    </div>
                  )}
                </dl>
              </article>
            ))}
          </div>
        </Section>
      ))}
      <Section eyebrow="FastAPI or Django?" title="Choosing the backend framework.">
        <div className="max-w-3xl space-y-5 leading-8 text-slate-400">
          <p>
            Both are mature Python frameworks, and we build with both.{' '}
            <strong className="font-medium text-white">FastAPI</strong> suits API-first products,
            integration services, and backends consumed by a separate Next.js or mobile front end.{' '}
            <strong className="font-medium text-white">Django</strong> suits products where a
            built-in admin, ORM, and established conventions speed up delivery, such as internal
            tools and data-heavy back offices.
          </p>
          <p>
            If you already have a codebase, we usually continue with the framework it uses. For a
            new product, the choice follows from how the product will be used and maintained.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/services/backend-development" className="button button-ghost">
            Backend development <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/services/saas-development" className="button button-ghost">
            SaaS development <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/services/ai-development" className="button button-ghost">
            AI development <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Section>
      <section className="shell pb-24 pt-6 md:pb-28 md:pt-10">
        <div className="card p-7 sm:p-10 md:p-14">
          <p className="eyebrow">Start a conversation</p>
          <h2 className="display-title mt-5 max-w-2xl text-3xl font-semibold md:text-5xl">
            Not sure which stack fits your project?
          </h2>
          <p className="mt-6 max-w-2xl leading-8 text-slate-400">
            Describe what you need to build. The technology choice follows from the product, not the
            other way round. Agencies can also read how we work as a{' '}
            <Link href="/for-agencies" className="text-lavender underline-offset-2 hover:underline">
              white-label development partner
            </Link>
            .
          </p>
          <Link href="/contact" className="button button-primary mt-8">
            Discuss your project <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
