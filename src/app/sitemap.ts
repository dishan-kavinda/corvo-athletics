import type { MetadataRoute } from 'next';
import { products } from '@/content/catalog';
import { brand } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/shop', '/size-guide', '/about', '/contact', '/shipping', '/returns', '/privacy', '/terms'];
  return [
    ...pages.map((p) => ({ url: `${brand.siteUrl}${p}`, lastModified: new Date() })),
    ...products.map((p) => ({ url: `${brand.siteUrl}/shop/${p.slug}`, lastModified: new Date() })),
  ];
}
