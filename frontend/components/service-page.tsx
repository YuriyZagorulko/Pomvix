import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { Accordion } from '@/components/accordion';
import { serviceJsonLd } from '@/lib/seo';
import { caseStudies } from '@/lib/case-studies';
import { services, type Service } from '@/lib/services';

/** Services whose clients are often agencies; these pages link to /for-agencies. */
const agencyRelevantServices = new Set(['web-development', 'saas-development', 'ai-development']);

export function ServicePage({ service }: { service: Service }) {
  const Icon = service.icon;
  const topic = service.topic;
  const relatedCaseStudies = caseStudies.filter((study) =>
    study.relatedServiceSlugs.includes(service.slug),
  );
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(service)) }}
      />
      <PageHero eyebrow="Pomvix services" title={service.title} description={service.description}>
        <Link href="/contact" className="button button-primary">
          Discuss your project <ArrowRight size={16} />
        </Link>
        <Link href="/services" className="button button-ghost">
          View all services
        </Link>
      </PageHero>
      <Section eyebrow="Service overview" title={`What our ${topic} service covers.`}>
        <div className="grid gap-10 md:grid-cols-[1.2fr_.8fr]">
          <div>
            <p className="max-w-2xl leading-8 text-slate-400">{service.overview}</p>
            <h3 className="mt-10 text-2xl">What this service helps solve</h3>
            <ul className="mt-5 space-y-3 text-slate-400">
              {service.problems.map((item) => (
                <li className="flex gap-3" key={item}>
                  <Check className="mt-1 shrink-0 text-mint" size={17} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-8">
            <Icon className="text-mint" size={28} />
            <h3 className="mt-8 text-2xl">A good fit for</h3>
            <p className="mt-4 leading-7 text-slate-400">{service.audience}</p>
            <h3 className="mt-8 text-2xl">Expected outcomes</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-400">
              {service.outcomes.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section eyebrow="Business challenges" title={`Problems ${topic} work usually solves.`}>
        <div className="grid gap-5 md:grid-cols-3">
          {(service.challenges ?? service.problems).map((item) => (
            <div className="card p-7" key={item}>
              <p className="leading-7 text-slate-400">{item}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section
        eyebrow="Business value"
        title={`What you get from ${topic} done well.`}
        className="border-y border-white/[.06] bg-white/[.015]"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {(service.benefits ?? service.outcomes).map((item) => (
            <div className="flex gap-3 card p-6" key={item}>
              <Check className="mt-1 shrink-0 text-mint" size={17} />
              <p className="leading-7 text-slate-400">{item}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section eyebrow="What we build" title={`Typical ${topic} projects and features.`}>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-2xl">Project types</h3>
            <ul className="mt-5 space-y-3 text-slate-400">
              {(service.projectTypes ?? []).map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-2xl">Frequently requested features</h3>
            <ul className="mt-5 space-y-3 text-slate-400">
              {(service.features ?? []).map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section eyebrow="How projects start" title="Scope first, then a plan you can rely on.">
        <p className="max-w-3xl leading-8 text-slate-400">
          Every project starts with a conversation about the goal, the users, and your existing
          systems. Scope, deliverables, pricing, and the review schedule are then agreed for your
          project before work begins. We do not quote standard durations, because the right plan
          depends on the workflow, integrations, and risks involved.
        </p>
      </Section>
      <Section
        eyebrow="A deeper view"
        title={`How we approach ${topic}.`}
        className="border-y border-white/[.06] bg-white/[.015]"
      >
        <div className="max-w-3xl space-y-6 text-slate-400">
          {(service.longDescription ?? []).map((paragraph) => (
            <p className="leading-8" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </Section>
      <Section
        eyebrow="How we work"
        title={`The ${topic} process, step by step.`}
        className="border-y border-white/[.06] bg-white/[.015]"
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {service.process.map((item, index) => (
            <div className="card p-7" key={item}>
              <span className="text-4xl font-light text-lavender">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-8 text-xl">{item}</h3>
            </div>
          ))}
        </div>
      </Section>
      <Section eyebrow="Technology choices" title={`Technologies we use for ${topic}.`}>
        <div className="flex flex-wrap gap-3">
          {service.technologies.map((technology) => (
            <span
              className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-sm text-slate-300"
              key={technology}
            >
              {technology}
            </span>
          ))}
        </div>
        <Link href="/technologies" className="button button-ghost mt-8">
          What each technology is used for <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </Section>
      <Section eyebrow="Why Pomvix" title={`Why work with Pomvix on ${topic}.`}>
        <div className="grid gap-5 md:grid-cols-3">
          {service.why.map((item) => (
            <div className="card p-7" key={item}>
              <p className="leading-7 text-slate-400">{item}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section
        eyebrow="Questions"
        title={`${service.title}: frequently asked questions`}
        className="border-y border-white/[.06] bg-white/[.015]"
      >
        <div className="max-w-3xl space-y-3">
          {service.faqs.map((faq) => (
            <Accordion title={faq.question} key={faq.question}>
              <p className="leading-7 text-slate-400">{faq.answer}</p>
            </Accordion>
          ))}
        </div>
      </Section>
      {relatedCaseStudies.length > 0 && (
        <Section
          eyebrow="Related case study"
          title="A related system from our own work."
          className="border-y border-white/[.06] bg-white/[.015]"
        >
          <div className="grid gap-5 md:grid-cols-2">
            {relatedCaseStudies.map((study) => (
              <Link
                href={`/case-studies/${study.slug}`}
                className="card group p-7 transition hover:-translate-y-1 hover:border-indigo-300/40"
                key={study.slug}
              >
                <p className="text-xs uppercase tracking-[.15em] text-mint">{study.badge}</p>
                <h3 className="mt-4 text-xl">{study.subtitle}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{study.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-slate-400 group-hover:text-white">
                  Read the case study <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </Section>
      )}
      {agencyRelevantServices.has(service.slug) && (
        <Section eyebrow="For agencies" title="Need this for an agency client?">
          <p className="max-w-3xl leading-8 text-slate-400">
            Pomvix also works as a white-label development partner for digital, SEO, and design
            agencies: the agency keeps the client relationship, and we handle the agreed technical
            work.
          </p>
          <Link href="/for-agencies" className="button button-ghost mt-8">
            Development partner for agencies <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </Section>
      )}
      <Section title="Related services.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {services
            .filter((item) => item.slug !== service.slug)
            .map((item) => (
              <Link
                className="card group flex flex-col p-6 transition hover:-translate-y-1 hover:border-indigo-300/40"
                href={`/services/${item.slug}`}
                key={item.slug}
              >
                <span className="text-sm text-mint">{item.shortTitle}</span>
                <h3 className="mt-3 text-lg">{item.title}</h3>
                <span className="mt-auto inline-flex pt-6 items-center gap-2 text-sm text-slate-400 group-hover:text-white">
                  Explore service <ArrowRight size={15} />
                </span>
              </Link>
            ))}
        </div>
        <Link href="/contact" className="button button-primary mt-10">
          Discuss your project <ArrowRight size={16} />
        </Link>
        <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-400">
          <Link href="/process">See the Pomvix process</Link>
          <Link href="/faq">Read all FAQs</Link>
          <Link href="/contact">Contact Pomvix</Link>
        </div>
      </Section>
    </main>
  );
}
