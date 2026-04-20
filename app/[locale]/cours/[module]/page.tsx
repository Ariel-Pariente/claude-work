import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import { ArrowRight, Clock, GraduationCap, FileText } from 'lucide-react';
import { getAllModules, getModuleWithFallback } from '@/lib/content';
import { categoryLabel } from '@/lib/navigation';
import { routing } from '@/i18n/routing';
import { mdxComponents } from '@/components/mdx/mdx-components';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Callout } from '@/components/mdx/Callout';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils';
import { levelBadgeClass } from '@/lib/ui';

const DEFAULT_LOCALE = routing.defaultLocale;
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://claude-docs.example.com';

export function generateStaticParams() {
  const params: { locale: string; module: string }[] = [];
  for (const locale of routing.locales) {
    for (const mod of getAllModules(locale)) {
      params.push({ locale, module: mod.id });
    }
  }
  return params;
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; module: string }>;
}): Promise<Metadata> {
  const { locale, module: moduleId } = await params;
  const found = getModuleWithFallback(locale, DEFAULT_LOCALE, moduleId);
  if (!found) return {};
  const { module: mod } = found;
  const canonical = `${SITE_URL}/${locale}/cours/${moduleId}`;
  const ogLocale = locale === 'fr' ? 'fr_FR' : 'en_US';
  return {
    title: mod.meta.title,
    description: mod.meta.description,
    alternates: { canonical },
    openGraph: {
      title: mod.meta.title,
      description: mod.meta.description,
      type: 'website',
      url: canonical,
      locale: ogLocale
    },
    twitter: {
      card: 'summary_large_image',
      title: mod.meta.title,
      description: mod.meta.description
    }
  };
}

export default async function ModulePage({
  params
}: {
  params: Promise<{ locale: string; module: string }>;
}) {
  const { locale, module: moduleId } = await params;
  setRequestLocale(locale);

  const found = getModuleWithFallback(locale, DEFAULT_LOCALE, moduleId);
  if (!found) notFound();
  const { module: mod, fallback } = found;

  const t = await getTranslations();
  const firstArticle = mod.categories[0]?.articles[0];

  return (
    <article className="min-w-0 flex-1">
      <Breadcrumb
        items={[
          { label: t('nav.courses'), href: `/${locale}/cours` },
          { label: mod.meta.title }
        ]}
      />

      {fallback && (
        <Callout type="warning">{t('article.translationPending')}</Callout>
      )}

      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {mod.meta.title}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          {mod.meta.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${levelBadgeClass(
              mod.meta.level
            )}`}
          >
            <GraduationCap className="h-3 w-3" />
            {t(`level.${mod.meta.level}`)}
          </span>
          {mod.meta.estimatedDuration && (
            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {mod.meta.estimatedDuration}
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
            <FileText className="h-3 w-3" />
            {t('catalog.articlesCount', { count: mod.articleCount })}
          </span>
          {mod.meta.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 text-xs text-muted-foreground">
          {t('article.lastUpdated')}{' '}
          {formatDate(mod.meta.lastUpdated, locale)}
        </div>

        {firstArticle && (
          <div className="mt-6">
            <Button asChild size="lg">
              <Link href={firstArticle.href}>
                {t('module.startCourse')}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        )}
      </header>

      {mod.body.trim() && (
        <div className="prose-doc mb-10">
          <MDXRemote
            source={mod.body}
            components={mdxComponents}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [rehypeSlug]
              },
              blockJS: false
            }}
          />
        </div>
      )}

      <section>
        <h2 className="mb-4 text-xl font-semibold">
          {t('module.tableOfContents')}
        </h2>
        <div className="flex flex-col gap-8">
          {mod.categories.map((cat) => (
            <div key={cat.slug}>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                {categoryLabel(cat.slug, locale)}
              </h3>
              <ol className="flex flex-col gap-2">
                {cat.articles.map((a, i) => (
                  <li key={a.slug.join('/')}>
                    <Link
                      href={a.href}
                      className="group flex items-start gap-3 rounded-lg border p-4 transition-colors hover:border-primary"
                    >
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground">
                        {i + 1}
                      </span>
                      <div className="flex-1">
                        <div className="font-medium group-hover:text-primary">
                          {a.title}
                        </div>
                        <div className="mt-1 text-sm text-muted-foreground">
                          {a.description}
                        </div>
                        <div className="mt-2 text-xs text-muted-foreground">
                          {a.estimatedReadingTime} {t('article.readingTime')}
                        </div>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
