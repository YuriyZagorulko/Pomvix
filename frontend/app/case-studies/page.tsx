import type { Metadata } from 'next';
import { PageHero } from '@/components/page-hero';
import { Section } from '@/components/section';
import { CaseStudyCards } from '@/components/case-study-cards';
import { pageJsonLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  'Case Studies',
  'Technical case studies from Pomvix, including Gadgeto, our own e-commerce platform: supplier catalog imports, data normalization, and channel exports.',
  '/case-studies',
);

export default function CaseStudiesIndexPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            pageJsonLd(String(metadata.title), String(metadata.description), '/case-studies'),
          ),
        }}
      />
      <PageHero
        eyebrow="Pomvix case studies"
        title="Real engineering, described honestly."
        description="These pages document engineering work Pomvix has built: platform decisions, trade-offs, and delivery. Each case study states clearly whether it describes our own product or client work."
      />
      <Section eyebrow="Featured work" title="In-depth technical case studies.">
        <p className="max-w-3xl leading-8 text-slate-400">
          Gadgeto is Pomvix’s own e-commerce product, built and run independently. It is not a
          client engagement, and no client results or testimonials are implied.
        </p>
        <CaseStudyCards />
      </Section>
    </main>
  );
}
