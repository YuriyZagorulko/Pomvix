import { ArrowRight, ArrowUpRight, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { services } from '@/lib/services';

const cardClass =
  'card group flex h-full flex-col p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-300/40';

/**
 * The five service cards plus a sixth "help me choose" card, so the 3-column
 * grid has no empty slot.
 */
export function ServiceCards({
  fullTitles = false,
  finalCard = {
    href: '/services',
    title: 'Not sure which fits?',
    text: 'Compare the services side by side and see which one matches your situation.',
    cta: 'Compare services',
  },
}: {
  /** Show the full service title (services hub) instead of the short label. */
  fullTitles?: boolean;
  finalCard?: { href: string; title: string; text: string; cta: string };
}) {
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => {
        const Icon = service.icon;
        return (
          <Link href={`/services/${service.slug}`} className={cardClass} key={service.slug}>
            <Icon className="mb-6 text-mint" size={24} aria-hidden="true" />
            <h3 className="text-xl font-medium">
              {fullTitles ? service.title : service.shortTitle}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">{service.description}</p>
            <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm text-slate-400 transition group-hover:text-white">
              Explore service <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </Link>
        );
      })}
      <Link
        href={finalCard.href}
        className={cardClass}
        // .card sets a solid border shorthand, so the dashed style is applied inline.
        style={{ borderStyle: 'dashed' }}
      >
        <MessageSquare className="mb-6 text-lavender" size={24} aria-hidden="true" />
        <h3 className="text-xl font-medium">{finalCard.title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-400">{finalCard.text}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm text-lavender">
          {finalCard.cta} <ArrowRight size={15} aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
}
