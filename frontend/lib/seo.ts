import type { Metadata } from 'next';
import { founder, getSiteUrl, siteConfig } from '@/lib/site';
import type { Service } from '@/lib/services';

/**
 * The sitewide share image. logo.png is stored as WebP data; its real size is
 * 1308×487, so the declared dimensions match the file.
 */
const defaultShareImage = {
  url: getSiteUrl('/logo.png'),
  width: 1308,
  height: 487,
  alt: 'Pomvix — software development studio',
};

export type ShareImage = { url: string; width: number; height: number; alt: string };

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  shareImage: ShareImage = defaultShareImage,
): Metadata {
  const url = getSiteUrl(path);
  const image = { ...shareImage, url: getSiteUrl(shareImage.url) };
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: `${title} — Pomvix`,
      description,
      url,
      type: 'website',
      siteName: siteConfig.name,
      locale: 'en_US',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} — Pomvix`,
      description,
      images: [image.url],
    },
  };
}

/**
 * Use a title exactly as given, bypassing the layout's "%s — Pomvix" template.
 * Needed for the homepage (the template does not apply to the root segment) and
 * for titles that already contain the brand.
 */
export function withAbsoluteTitle(metadata: Metadata, title: string): Metadata {
  return { ...metadata, title: { absolute: title } };
}

export function serviceJsonLd(service: Service) {
  const url = getSiteUrl(`/services/${service.slug}`);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: service.title,
        serviceType: service.shortTitle,
        description: service.description,
        // Reference the single sitewide Organization entity declared in app/layout.tsx
        // instead of re-declaring a provider node on every service page.
        provider: { '@id': `${siteConfig.url}#organization` },
        areaServed: ['US', 'Western Europe'],
        url,
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        name: service.title,
        description: service.description,
        url,
        // Reference the canonical WebSite entity by @id so the graph has one WebSite node.
        isPartOf: { '@id': `${siteConfig.url}#website` },
        about: { '@id': `${url}#service` },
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
          { '@type': 'ListItem', position: 3, name: service.title, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: service.faqs.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  };
}

export function pageJsonLd(title: string, description: string, path: string, type = 'WebPage') {
  const url = getSiteUrl(path);
  const isHome = url === siteConfig.url;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': type,
        '@id': `${url}#page`,
        name: title,
        description,
        url,
        // Reference the canonical WebSite entity by @id rather than embedding a second copy.
        isPartOf: { '@id': `${siteConfig.url}#website` },
        inLanguage: 'en-US',
      },
      // The homepage needs no breadcrumb (a Home → Home trail is meaningless).
      ...(isHome
        ? []
        : [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
                { '@type': 'ListItem', position: 2, name: title, item: url },
              ],
            },
          ]),
    ],
  };
}

/** Person entity for the founder, shared by the layout graph and article bylines. */
export function founderJsonLd() {
  return {
    '@type': 'Person',
    '@id': `${siteConfig.url}#founder`,
    name: founder.name,
    jobTitle: founder.jobTitle,
    image: getSiteUrl(founder.photo),
    url: getSiteUrl('/contact'),
    sameAs: [founder.linkedIn],
    worksFor: { '@id': `${siteConfig.url}#organization` },
  };
}

export function caseStudyJsonLd(
  title: string,
  description: string,
  slug: string,
  options: {
    publicSiteUrl?: string;
    datePublished?: string;
    dateModified?: string;
    image?: string;
  } = {},
) {
  const { publicSiteUrl, datePublished, dateModified, image } = options;
  const url = getSiteUrl(`/case-studies/${slug}`);
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: title,
      description,
      url,
      isPartOf: { '@id': `${siteConfig.url}#website` },
      inLanguage: 'en-US',
      author: { '@id': `${siteConfig.url}#founder` },
      publisher: { '@id': `${siteConfig.url}#organization` },
      ...(datePublished ? { datePublished } : {}),
      ...(dateModified ? { dateModified } : {}),
      ...(image ? { image: getSiteUrl(image) } : {}),
      // The project's own public website, referenced without declaring a second WebSite node.
      ...(publicSiteUrl ? { mentions: { '@type': 'WebSite', url: publicSiteUrl } } : {}),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Case studies',
          item: getSiteUrl('/case-studies'),
        },
        { '@type': 'ListItem', position: 3, name: title, item: url },
      ],
    },
  ];

  return { '@context': 'https://schema.org', '@graph': graph };
}

export function faqJsonLd(
  groups: { title: string; items: { question: string; answer: string }[] }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: groups
      .flatMap((group) => group.items)
      .map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
  };
}
