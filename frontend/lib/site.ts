/**
 * Central site configuration.
 *
 * All values are environment-driven. `NEXT_PUBLIC_*` variables are inlined
 * at build time by Next.js, so they must be provided when building the
 * frontend image (see docker-compose.prod.yml).
 */

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://pomvix.com';
const siteUrl = new URL(configuredSiteUrl);

export const siteConfig = {
  /** Public site origin, e.g. https://pomvix.com */
  // Keep production URLs canonical even if a build is run without env vars.
  // Local development can still override this with NEXT_PUBLIC_SITE_URL.
  url: siteUrl.origin,
  /** Public API base URL, e.g. https://pomvix.com/api/v1 */
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  /** Public contact email address */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@pomvix.com',
  name: 'Pomvix',
  /**
   * Canonical organization description, reused by the Organization and WebSite
   * entities in app/layout.tsx so both nodes describe the same business.
   */
  description:
    'Pomvix is an independent software development studio operated directly by its Founder & Lead Engineer. It designs and builds custom web applications, SaaS platforms, AI-powered features, and backend systems for businesses.',
} as const;

/**
 * Founder details approved by the owner for public use (2026-12-11).
 * Only add profiles here once the owner has confirmed them.
 */
export const founder = {
  name: 'Yuriy Zagorulko',
  jobTitle: 'Founder & Lead Engineer',
  experience: '10+ years',
  linkedIn: 'https://www.linkedin.com/in/yuriy-zagorulko-96b55617b/',
  photo: '/images/founder/yuriy-zagorulko.webp',
  photoWidth: 720,
  photoHeight: 960,
} as const;

/** Business facts approved by the owner for public use (2026-12-11). */
export const businessFacts = {
  markets: 'the United States and Western Europe',
  currencies: 'USD and EUR',
  responseTime: 'within one business day',
} as const;

/** Build an absolute URL using the configured public site origin. */
export function getSiteUrl(path = '/'): string {
  const url = new URL(path, siteConfig.url);

  // Next.js intentionally renders a root canonical as the origin without a
  // trailing slash when trailingSlash is disabled. Keep generated URLs aligned.
  return url.pathname === '/' ? url.origin : url.toString();
}
