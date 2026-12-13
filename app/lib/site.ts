// The site's one public address. Vercel serves the site on www and
// 308-redirects the bare domain (lodgely.ng → www.lodgely.ng), so every
// canonical, sitemap entry and social-share URL must use www. Pointing them
// at the bare domain sends Google to a redirect and it ignores the tag.
// Set NEXT_PUBLIC_SITE_URL per environment (no trailing slash). Falls back
// to production so a missing value never points Google at staging.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lodgely.ng').trim().replace(/\/+$/, '');

// Google Search Console "HTML tag" verification code (the content="..." value).
// Empty = no tag. Public by design: it is printed in every page's HTML.
export const GOOGLE_SITE_VERIFICATION = (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '').trim();

// Set NEXT_PUBLIC_ALLOW_INDEXING=false on staging/local so search engines
// don't index them. Anything else (including unset) allows indexing.
export const ALLOW_INDEXING = (process.env.NEXT_PUBLIC_ALLOW_INDEXING || '').trim().toLowerCase() !== 'false';

export const OG_IMAGE = `${SITE_URL}/lodgely_logo.png`;

// Next.js replaces a parent's openGraph block instead of merging it, so a
// page that sets its own openGraph must spread this in to keep the image.
export const OG_BASE = {
  type: 'website' as const,
  locale: 'en_NG',
  siteName: 'Lodgely',
  images: [{ url: OG_IMAGE, width: 869, height: 856, alt: 'Lodgely' }],
};
