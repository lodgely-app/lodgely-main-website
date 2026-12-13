import type { Metadata } from 'next';
import { OG_BASE } from '../lib/site';

// page.tsx is a client component, so its metadata lives here.
const title = 'Schedule a Demo';
const description =
  'See Lodgely in action. Book a walkthrough of Lodgely Developer, Facility and the Resident app with our team.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/schedule-demo' },
  openGraph: { ...OG_BASE, url: '/schedule-demo', title: `${title} | Lodgely`, description },
};

export default function ScheduleDemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
