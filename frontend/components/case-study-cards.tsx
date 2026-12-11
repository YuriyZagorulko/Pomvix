import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { caseStudies } from '@/lib/case-studies';

/**
 * Case-study cards. With a single study the card spans the full width and shows
 * its screenshot, instead of leaving half of a two-column grid empty.
 */
export function CaseStudyCards() {
  const featured = caseStudies.length === 1;
  return (
    <div className={`mt-10 grid gap-5 ${featured ? '' : 'md:grid-cols-2'}`}>
      {caseStudies.map((study) => (
        <Link
          href={`/case-studies/${study.slug}`}
          className={`card group grid overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-indigo-300/40 ${
            featured && study.cover ? 'md:grid-cols-[1fr_1.1fr]' : ''
          }`}
          key={study.slug}
        >
          <div className="flex flex-col p-7 md:p-9">
            <p className="eyebrow">{study.badge}</p>
            <h3 className="mt-5 text-2xl font-medium">
              {study.title}: {study.subtitle}
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-400">{study.excerpt}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {study.technologies.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1 text-xs text-slate-400"
                >
                  {tech}
                </span>
              ))}
            </div>
            <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm text-slate-400 transition group-hover:text-white">
              Read the case study <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </div>
          {featured && study.cover && (
            <div className="relative min-h-[220px] border-t border-white/[.08] bg-white/[.02] md:border-l md:border-t-0">
              <Image
                src={study.cover.src}
                alt={study.cover.alt}
                fill
                sizes="(max-width: 768px) 100vw, 560px"
                className="object-cover object-left-top"
              />
            </div>
          )}
        </Link>
      ))}
    </div>
  );
}
