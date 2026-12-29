import type { MetadataRoute } from 'next';
import { SITE_URL } from './lib/site';
import { SHOW_REALTOR, SHOW_INVESTMENT, SHOW_OWNER } from './lib/productFlags';

type Entry = { path: string; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; priority: number; show?: boolean };

// Hidden products 404 (see productFlags.ts), so they are left out until their
// flag is turned on. Listing a 404 in the sitemap makes Search Console report errors.
const ENTRIES: Entry[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/facility', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/facility/pricing', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/developer', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/developer/pricing', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/resident', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/owner', changeFrequency: 'monthly', priority: 0.8, show: SHOW_OWNER },
  { path: '/realtor', changeFrequency: 'weekly', priority: 0.8, show: SHOW_REALTOR },
  { path: '/marketplace', changeFrequency: 'weekly', priority: 0.8, show: SHOW_INVESTMENT },
  { path: '/schedule-demo', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/services/project-management', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/services/facility-management-training', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/services/change-management', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/services/business-advisory', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ENTRIES.filter((e) => e.show !== false).map((e) => ({
    url: e.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${e.path}`,
    changeFrequency: e.changeFrequency,
    priority: e.priority,
  }));
}
