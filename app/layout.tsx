import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { MetaPixel } from "@/components/analytics/MetaPixel";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { SITE_URL, SOCIAL_PROFILES } from "@/lib/seo/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Each page's canonical URL is its own path on the main domain
  alternates: { canonical: './' },
  applicationName: 'VeyraTech',
  category: 'technology',
  title: {
    default: 'VeyraTech | Custom Software Development & Business Solutions Kenya',
    template: '%s | VeyraTech'
  },
  description: 'VeyraTech delivers custom software development, website development, business management systems, POS solutions, and mobile applications in Kenya. Transform your business with expert software solutions.',
  keywords: [
    'software development Kenya',
    'custom software Kenya',
    'website development Kenya',
    'business management systems Kenya',
    'POS systems Kenya',
    'inventory management software Kenya',
    'mobile app development Kenya',
    'CRM development Kenya',
    'VeyraTech',
    'enterprise software',
    'system integration Kenya',
    'software solutions Nairobi',
    'business automation Kenya',
    'custom web applications',
    'technology consulting Kenya',
    'AI automation Kenya',
    'cloud solutions Kenya',
    'digital transformation Kenya'
  ],
  authors: [{ name: 'VeyraTech' }],
  creator: 'VeyraTech',
  publisher: 'VeyraTech',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: SITE_URL,
    siteName: 'VeyraTech',
    title: 'VeyraTech | Custom Software Development & Business Solutions Kenya',
    description: 'Transform your business with custom software development, business management systems, POS solutions, and mobile applications in Kenya.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VeyraTech | Software Development Kenya',
    description: 'Custom software development and business solutions in Kenya',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
  },
  manifest: '/site.webmanifest',
  verification: {
    google: '8q8QM4KIH_uXEQnS1Zgk4icbTRr9xX7GpA4PEFOngyU',
    other: {
      'msvalidate.01': '3F5EEB75E04C36C1E3134FE591300BBE',
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured data for better SEO
  // One Organization + one WebSite entity, site-wide. Page-level schemas reference these by @id.
  // WebSite.name/alternateName is what Google uses for the "site name" shown on brand searches.
  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'VeyraTech',
    alternateName: ['Veyra Tech', 'Veyratech', 'VeyraTech Kenya', 'veyratech.co.ke'],
    inLanguage: 'en-KE',
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  const organization = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'VeyraTech',
    alternateName: ['Veyra Tech', 'Veyratech', 'VeyraTech Kenya'],
    url: SITE_URL,
    ...(SOCIAL_PROFILES.length ? { sameAs: SOCIAL_PROFILES.map((p) => p.url) } : {}),
    logo: `${SITE_URL}/apple-icon`,
    email: 'hello@veyratech.co.ke',
    telephone: '+254745247211',
    description: 'VeyraTech is a technology consulting and software engineering firm based in Nairobi, Kenya, working with businesses in Africa and around the world: technology strategy, AI adoption, digital transformation, custom software, systems integration, and BizTrack, our AI business management system.',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'KE',
      addressRegion: 'Nairobi',
      addressLocality: 'Nairobi',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'hello@veyratech.co.ke',
      contactType: 'Customer Service',
      availableLanguage: ['English'],
      areaServed: 'KE',
    },
    areaServed: [{ '@type': 'Country', name: 'Kenya' }, 'Africa', 'Worldwide'],
    knowsAbout: [
      'Technology Consulting',
      'Custom Software Development',
      'Website Development',
      'Business Management Systems',
      'POS & Inventory Systems',
      'Mobile Application Development',
      'System Integration',
      'M-Pesa Integration',
      'AI & Business Automation',
      'Digital Transformation',
    ],
  };

  const jsonLd = { '@context': 'https://schema.org', '@graph': [organization, website] };

  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </head>
      <body>
        {children}
        {/* Analytics */}
        {process.env.NEXT_PUBLIC_META_PIXEL_ID && (
          <MetaPixel pixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID} />
        )}
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
      </body>
    </html>
  );
}
