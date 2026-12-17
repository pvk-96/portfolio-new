import type { MetadataRoute } from 'next';
import content from '@/data/cms.json';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api/'],
    },
    sitemap: `${content.meta.siteUrl}/sitemap.xml`,
    host: content.meta.siteUrl,
  };
}
