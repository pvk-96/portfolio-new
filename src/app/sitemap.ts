import type { MetadataRoute } from 'next';
import content from '@/data/cms.json';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = content.meta.siteUrl;
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/roadmap`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];
}
