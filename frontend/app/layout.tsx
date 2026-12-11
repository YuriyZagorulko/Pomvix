import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import Script from 'next/script';
import type { ReactNode } from 'react';
import './globals.css';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { openAiPixelInstallScript } from '@/lib/openai-pixel';
import { getSiteUrl, siteConfig } from '@/lib/site';
import { founderJsonLd } from '@/lib/seo';

const openAiPixelScript = openAiPixelInstallScript(process.env.NEXT_PUBLIC_OPENAI_PIXEL_ID);

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' });

export const metadata: Metadata = {
  title: {
    default: 'Custom Software Development for Your Business — Pomvix',
    template: '%s — Pomvix',
  },
  description:
    'Pomvix is a software development studio that designs and builds custom web applications, SaaS platforms, and AI-powered features for businesses.',
  metadataBase: new URL(siteConfig.url),
  alternates: { canonical: getSiteUrl('/') },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  manifest: '/manifest.webmanifest',
  category: 'technology',
  applicationName: 'Pomvix',
  formatDetection: { telephone: false },
  icons: {
    icon: '/icon.webp',
    shortcut: '/icon.webp',
    apple: '/icon.webp',
  },
  openGraph: {
    title: 'Custom Software Development for Your Business — Pomvix',
    description:
      'Custom web applications, SaaS platforms, and AI-powered features, designed and built by the Pomvix software development studio.',
    type: 'website',
    siteName: 'Pomvix',
    locale: 'en_US',
    url: getSiteUrl('/'),
    images: [
      { url: '/logo.png', width: 1308, height: 487, alt: 'Pomvix — software development studio' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Software Development for Your Business — Pomvix',
    description:
      'Custom web applications, SaaS platforms, and AI-powered features, designed and built by the Pomvix software development studio.',
    images: ['/logo.png'],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {openAiPixelScript ? (
          <script
            id="openai-measurement-pixel"
            dangerouslySetInnerHTML={{ __html: openAiPixelScript }}
          />
        ) : null}
        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MKJ558NQ');`,
          }}
        />
        {/* End Google Tag Manager */}
      </head>
      <body className={manrope.variable}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MKJ558NQ"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': `${siteConfig.url}#organization`,
                  name: 'Pomvix',
                  url: siteConfig.url,
                  logo: `${siteConfig.url}/logo.png`,
                  // schema.org `email` expects a plain address, not a mailto: URI.
                  email: siteConfig.contactEmail,
                  description: siteConfig.description,
                  knowsAbout: [
                    'Custom software development',
                    'AI development',
                    'SaaS development',
                    'MVP development',
                    'Web application development',
                    'Backend development',
                    'White-label development for agencies',
                  ],
                  areaServed: ['US', 'Western Europe'],
                  // Pomvix is operated directly by its Founder & Lead Engineer,
                  // who is shown on the About page.
                  founder: { '@id': `${siteConfig.url}#founder` },
                  contactPoint: {
                    '@type': 'ContactPoint',
                    contactType: 'sales',
                    email: siteConfig.contactEmail,
                  },
                },
                founderJsonLd(),
                {
                  '@type': 'WebSite',
                  '@id': `${siteConfig.url}#website`,
                  name: 'Pomvix',
                  url: siteConfig.url,
                  description: siteConfig.description,
                  publisher: { '@id': `${siteConfig.url}#organization` },
                },
              ],
            }),
          }}
        />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
