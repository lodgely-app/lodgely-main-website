import type { Metadata } from 'next';
import { OG_BASE } from '../lib/site';

// page.tsx is a client component, so its metadata lives here.
const title = 'Lodgely Developer - Construction Project Management Software';
const description =
  'Run the whole project, not just the paperwork. Lodgely Developer brings milestones, tasks, BoQ budgets, procurement, inventory and project spend for real estate developers into one place.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/developer' },
  openGraph: { ...OG_BASE, url: '/developer', title, description },
  twitter: { card: 'summary_large_image', title, description },
};

export default function DeveloperLayout({ children }: { children: React.ReactNode }) {
  return children;
}
