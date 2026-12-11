import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Linkedin } from 'lucide-react';
import { founder } from '@/lib/site';

/**
 * Founder profile. Only owner-approved facts are shown: name, role, 10+ years of
 * experience, the approved photo, and the approved LinkedIn profile.
 */
export function FounderCard({
  headingLevel = 'h3',
  showAboutLink = false,
  children,
}: {
  headingLevel?: 'h2' | 'h3';
  showAboutLink?: boolean;
  children?: React.ReactNode;
}) {
  const Heading = headingLevel;
  return (
    <div className="card grid gap-8 p-7 sm:grid-cols-[200px_1fr] sm:items-start md:p-9">
      <Image
        src={founder.photo}
        alt={`${founder.name}, ${founder.jobTitle} at Pomvix`}
        width={founder.photoWidth}
        height={founder.photoHeight}
        sizes="(max-width: 640px) 60vw, 200px"
        className="h-auto w-48 rounded-[14px] border border-white/[.08] object-cover sm:w-full"
      />
      <div>
        <p className="eyebrow">{founder.jobTitle}</p>
        <Heading className="mt-4 text-2xl font-medium text-white md:text-3xl">
          {founder.name}
        </Heading>
        <div className="mt-5 space-y-4 leading-8 text-slate-400">
          {children ?? (
            <p>
              {founder.name} founded Pomvix and leads every project directly. He has{' '}
              {founder.experience} of experience in commercial software development, working across
              front ends, backends, and the systems that connect them.
            </p>
          )}
        </div>
        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href={founder.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-ghost"
          >
            <Linkedin size={15} aria-hidden="true" /> LinkedIn profile
          </a>
          {showAboutLink && (
            <Link href="/about" className="button button-ghost">
              About Pomvix <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
