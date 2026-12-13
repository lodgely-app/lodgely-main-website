import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Lodgely - Premium Facility Management Software' },
  alternates: { canonical: '/facility' },
  description:
    'Lodgely is the ultimate facility management solution. Manage facilities, track service charges, handle maintenance, and securely onboard tenants with our unified platform.',
  openGraph: {
    type: 'website',
    url: '/facility',
    title: 'Lodgely - Premium Facility Management Software',
    description:
      'Lodgely is the ultimate facility management solution. Manage facilities, track service charges, handle maintenance, and securely onboard tenants with our unified platform.',
    images: [
      {
        url: '/lodgely_logo.png',
        width: 869,
        height: 856,
        alt: 'Lodgely Facility Management',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lodgely - Premium Facility Management Software',
    description:
      'Lodgely is the ultimate facility management solution. Manage facilities, track service charges, handle maintenance, and securely onboard tenants with our unified platform.',
    images: ['/lodgely_logo.png'],
  },
};

export default function FacilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
