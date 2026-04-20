import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getAllModules } from '@/lib/content';
import { routing } from '@/i18n/routing';
import { CatalogGrid, type CatalogModule } from '@/components/catalog/CatalogGrid';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://claude-docs.example.com';

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'catalog' });
  const canonical = `${SITE_URL}/${locale}/cours`;
  const ogLocale = locale === 'fr' ? 'fr_FR' : 'en_US';
  return {
    title: t('title'),
    description: t('subtitle'),
    alternates: { canonical },
    openGraph: {
      title: t('title'),
      description: t('subtitle'),
      type: 'website',
      url: canonical,
      locale: ogLocale
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('subtitle')
    }
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function CatalogPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('catalog');
  const tLevel = await getTranslations('level');

  const modules = getAllModules(locale).filter(
    (m) => m.meta.status !== 'draft'
  );

  const payload: CatalogModule[] = modules.map((m) => ({
    id: m.id,
    href: `/${locale}/cours/${m.id}`,
    title: m.meta.title,
    description: m.meta.description,
    icon: m.meta.icon ?? 'BookOpen',
    level: m.meta.level,
    status: m.meta.status,
    estimatedDuration: m.meta.estimatedDuration,
    tags: m.meta.tags,
    articleCount: m.articleCount,
    articlesCountLabel: t('articlesCount', { count: m.articleCount })
  }));

  return (
    <main className="container py-16 sm:py-20">
      <header className="mb-12 max-w-3xl">
        <h1
          className="font-display text-4xl font-semibold text-foreground sm:text-5xl"
          style={{ letterSpacing: '-0.02em' }}
        >
          {t('title')}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[hsl(var(--text-secondary))]">
          {t('subtitle')}
        </p>
      </header>

      <CatalogGrid
        modules={payload}
        labels={{
          searchPlaceholder: t('searchPlaceholder'),
          filterByLevel: t('filterByLevel'),
          filterByTag: t('filterByTag'),
          all: t('all'),
          noResults: t('noResults'),
          comingSoonTitle: t('comingSoonTitle'),
          comingSoonDesc: t('comingSoonDesc'),
          levels: {
            beginner: tLevel('beginner'),
            intermediate: tLevel('intermediate'),
            advanced: tLevel('advanced')
          }
        }}
      />
    </main>
  );
}
