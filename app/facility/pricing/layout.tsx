import type { Metadata } from 'next';
import { FACILITY_PRICING } from '../../lib/pricing';
import { OG_BASE } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Pricing - Lodgely Facility',
  description:
    `No subscription and no setup fee. Lodgely Facility takes ${FACILITY_PRICING.feePercent}% of each resident payment, with every feature included for unlimited buildings, staff and residents.`,
  alternates: { canonical: '/facility/pricing' },
  openGraph: { ...OG_BASE, url: '/facility/pricing', title: 'Pricing - Lodgely Facility' },
};

export default function FacilityPricingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
