import type { MetadataRoute } from 'next';
import { getAllArticles } from '@/lib/content';
import { routing } from '@/i18n/routing';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://claude-docs.example.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    entries.push({
      url: `${SITE_URL}/${locale}`,
      changeFrequency: 'weekly',
      priority: 1
    });
    entries.push({
      url: `${SITE_URL}/${locale}/docs`,
      changeFrequency: 'weekly',
      priority: 0.8
    });

    for (const article of getAllArticles(locale)) {
      entries.push({
        url: `${SITE_URL}/${locale}/docs/${article.slug.join('/')}`,
        lastModified: article.frontmatter.lastUpdated,
        changeFrequency: 'monthly',
        priority: 0.6
      });
    }
  }

  return entries;
}
