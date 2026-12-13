import type { Metadata } from 'next';
import { DEVELOPER_PRICING, naira, plural } from '../../lib/pricing';
import { OG_BASE } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Pricing - Lodgely Developer',
  description:
    `Start free with ${plural(DEVELOPER_PRICING.freeUsers, 'user', 'users')} and ${plural(DEVELOPER_PRICING.freeProjects, 'project', 'projects')}. Lodgely Developer Pro is ${naira(DEVELOPER_PRICING.proYearly)} per user per month billed yearly, with procurement, inventory and finance for your whole team.`,
  alternates: { canonical: '/developer/pricing' },
  openGraph: { ...OG_BASE, url: '/developer/pricing', title: 'Pricing - Lodgely Developer' },
};

export default function DeveloperPricingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
