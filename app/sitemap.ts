import type { MetadataRoute } from 'next';
import { getAllArticles, getAllModules } from '@/lib/content';
import { routing } from '@/i18n/routing';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://claude-docs.example.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    entries.push({
      url: `${SITE_URL}/${locale}`,
      changeFrequency: 'weekly',
      priority: 1
    });
    entries.push({
      url: `${SITE_URL}/${locale}/cours`,
      changeFrequency: 'weekly',
      priority: 0.9
    });

    for (const mod of getAllModules(locale)) {
      if (mod.meta.status === 'draft') continue;
      entries.push({
        url: `${SITE_URL}/${locale}/cours/${mod.id}`,
        lastModified: mod.meta.lastUpdated,
        changeFrequency: 'weekly',
        priority: 0.8
      });
    }

    for (const article of getAllArticles(locale)) {
      entries.push({
        url: `${SITE_URL}/${locale}/cours/${article.slug.join('/')}`,
        lastModified: article.frontmatter.lastUpdated,
        changeFrequency: 'monthly',
        priority: 0.6
      });
    }
  }

  return entries;
}
