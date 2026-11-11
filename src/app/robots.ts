import type { MetadataRoute } from 'next';

const SITE_URL = 'https://copycathair.ie';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/checkout', '/cart', '/api/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
