import './globals.css';
import './landing.css';
import React from 'react';
import type { Metadata } from 'next';
import { SHOW_REALTOR, SHOW_INVESTMENT } from './lib/productFlags';
import { LeadDrawerProvider } from './components/marketing/LeadDrawer';
import { EnvironmentBadge } from './components/EnvironmentBadge';
import { SITE_URL, OG_IMAGE, GOOGLE_SITE_VERIFICATION, ALLOW_INDEXING } from './lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Lodgely - Smarter Real Estate',
    template: '%s | Lodgely',
  },
  description:
    'Proptech solutions for your real estate needs. Source it. Build it. Sell it. Buy it. Manage it.',
  keywords: [
    'property management',
    'facility management',
    'estate management',
    'service charge tracking',
    'landlord software',
    'tenant app',
    'Nigeria property management',
    'real estate developer software',
    ...(SHOW_REALTOR ? ['realtor CRM'] : []),
    ...(SHOW_INVESTMENT ? ['real estate investment platform'] : []),
  ],
  authors: [{ name: 'Lodgely Inc.', url: SITE_URL }],
  creator: 'Lodgely',
  publisher: 'Lodgely',
  robots: {
    index: ALLOW_INDEXING,
    follow: ALLOW_INDEXING,
    googleBot: {
      index: ALLOW_INDEXING,
      follow: ALLOW_INDEXING,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/lodgely_logo.png',
    shortcut: '/lodgely_logo.png',
    apple: '/lodgely_logo.png',
  },
  ...(GOOGLE_SITE_VERIFICATION ? { verification: { google: GOOGLE_SITE_VERIFICATION } } : {}),
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    siteName: 'Lodgely',
    title: 'Lodgely - Premium Facility Management Software',
    description:
      'Lodgely is the ultimate facility management solution. Manage facilities, track service charges, handle maintenance, and securely onboard tenants with our unified platform.',
    images: [
      {
        url: OG_IMAGE,
        width: 869,
        height: 856,
        alt: 'Lodgely Real Estate & Facility Management Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lodgely - Premium Facility Management Software',
    description:
      'Lodgely is the ultimate facility management solution. Manage facilities, track service charges, handle maintenance, and securely onboard tenants with our unified platform.',
    images: [OG_IMAGE],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Lodgely',
  operatingSystem: 'Web, iOS, Android',
  applicationCategory: 'BusinessApplication',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'NGN',
  },
  description:
    'Facility management software designed to simplify rent collection, service charge, maintenance tracking, and tenant onboarding.',
  url: SITE_URL,
  publisher: {
    '@type': 'Organization',
    name: 'Lodgely',
    logo: OG_IMAGE,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        <EnvironmentBadge />
        <LeadDrawerProvider>{children}</LeadDrawerProvider>
      </body>
    </html>
  );
}
