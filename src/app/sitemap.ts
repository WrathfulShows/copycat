import type { MetadataRoute } from 'next';
import { products, categories, productSlug } from '@/data/products';

const SITE_URL = 'https://copycathair.ie';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    '',
    '/catalog',
    '/trade-account',
    '/about',
    '/colour-match',
    '/contact',
    '/faq',
    '/delivery',
    '/privacy',
    '/terms',
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.7,
  }));

  const categoryRoutes = categories.map((category) => ({
    url: `${SITE_URL}/catalog/${category.id}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const productRoutes = products.map((product) => ({
    url: `${SITE_URL}/catalog/${product.categoryId}/${productSlug(product)}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
