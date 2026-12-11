export type CaseStudyMeta = {
  slug: string;
  title: string;
  subtitle: string;
  badge: string;
  excerpt: string;
  /** Public, non-admin URL only */
  publicSiteUrl?: string;
  relatedServiceSlugs: string[];
  technologies: string[];
  /** Screenshot used on case-study cards. */
  cover?: { src: string; width: number; height: number; alt: string };
};

export const caseStudies: CaseStudyMeta[] = [
  {
    slug: 'gadgeto',
    title: 'Gadgeto',
    subtitle: 'E-commerce Platform Engineering & Catalog Automation',
    badge: 'Own product · E-commerce platform',
    excerpt:
      'Gadgeto is Pomvix’s own e-commerce platform for electronics and computer equipment, not a client engagement. It covers supplier catalog imports, data normalization, and multi-channel product exports.',
    publicSiteUrl: 'https://gadgeto.com.ua/',
    relatedServiceSlugs: ['web-development', 'backend-development', 'saas-development'],
    cover: {
      src: '/images/case-studies/gadgeto/gadgeto-homepage.webp',
      width: 1573,
      height: 880,
      alt: 'Gadgeto storefront homepage',
    },
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'FastAPI',
      'PostgreSQL',
      'Redis',
      'Celery',
      'Docker',
    ],
  },
];

export const caseStudyBySlug = Object.fromEntries(
  caseStudies.map((study) => [study.slug, study]),
) as Record<string, CaseStudyMeta>;
