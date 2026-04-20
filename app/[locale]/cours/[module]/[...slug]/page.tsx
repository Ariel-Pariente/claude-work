import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypePrettyCode from 'rehype-pretty-code';
import remarkGfm from 'remark-gfm';
import {
  getAllArticles,
  getAllModules,
  getAdjacentArticles,
  getArticleWithFallback,
  getModule
} from '@/lib/content';
import { categoryLabel } from '@/lib/navigation';
import { extractToc } from '@/lib/toc';
import { routing } from '@/i18n/routing';
import { formatDate } from '@/lib/utils';
import { mdxComponents } from '@/components/mdx/mdx-components';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { PrevNext } from '@/components/layout/PrevNext';
import { TableOfContents } from '@/components/layout/TableOfContents';
import { Callout } from '@/components/mdx/Callout';

const DEFAULT_LOCALE = routing.defaultLocale;
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://claude-docs.example.com';

export function generateStaticParams() {
  const params: { locale: string; module: string; slug: string[] }[] = [];
  for (const locale of routing.locales) {
    for (const mod of getAllModules(locale)) {
      for (const article of getAllArticles(locale, mod.id)) {
        params.push({
          locale,
          module: mod.id,
          slug: article.slug.slice(1) // [category, article]
        });
      }
    }
  }
  return params;
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; module: string; slug: string[] }>;
}): Promise<Metadata> {
  const { locale, module: moduleId, slug } = await params;
  const fullSlug = [moduleId, ...slug];
  const found = getArticleWithFallback(locale, DEFAULT_LOCALE, fullSlug);
  if (!found) return {};
  const { article } = found;
  const canonical = `${SITE_URL}/${locale}/cours/${fullSlug.join('/')}`;
  const ogLocale = locale === 'fr' ? 'fr_FR' : 'en_US';

  return {
    title: article.frontmatter.title,
    description: article.frontmatter.description,
    alternates: { canonical },
    openGraph: {
      title: article.frontmatter.title,
      description: article.frontmatter.description,
      type: 'article',
      url: canonical,
      locale: ogLocale
    },
    twitter: {
      card: 'summary_large_image',
      title: article.frontmatter.title,
      description: article.frontmatter.description
    }
  };
}

const prettyCodeOptions = {
  theme: { dark: 'github-dark', light: 'github-light' },
  keepBackground: false
};

export default async function ArticlePage({
  params
}: {
  params: Promise<{ locale: string; module: string; slug: string[] }>;
}) {
  const { locale, module: moduleId, slug } = await params;
  setRequestLocale(locale);

  const fullSlug = [moduleId, ...slug];
  const found = getArticleWithFallback(locale, DEFAULT_LOCALE, fullSlug);
  if (!found) notFound();

  const { article, fallback } = found;
  const mod =
    getModule(locale, moduleId) ?? getModule(DEFAULT_LOCALE, moduleId);

  const t = await getTranslations('article');
  const tNav = await getTranslations('nav');
  const toc = extractToc(article.content);

  const { prev, next } = getAdjacentArticles(locale, fullSlug);

  const breadcrumbItems = [
    { label: tNav('courses'), href: `/${locale}/cours` },
    { label: mod?.meta.title ?? moduleId, href: `/${locale}/cours/${moduleId}` },
    {
      label: categoryLabel(article.categorySlug, locale),
      href: `/${locale}/cours/${moduleId}`
    },
    { label: article.frontmatter.title }
  ];

  return (
    <div className="flex gap-8">
      <article className="min-w-0 flex-1">
        <Breadcrumb items={breadcrumbItems} />

        {fallback && (
          <Callout type="warning">{t('translationPending')}</Callout>
        )}

        <div className="prose-doc">
          <h1>{article.frontmatter.title}</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            {article.frontmatter.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span>
              {t('lastUpdated')} {formatDate(article.frontmatter.lastUpdated, locale)}
            </span>
            <span>·</span>
            <span>
              {article.estimatedReadingTime} {t('readingTime')}
            </span>
            {article.frontmatter.version && (
              <>
                <span>·</span>
                <span>
                  {t('version')}: {article.frontmatter.version}
                </span>
              </>
            )}
            {article.frontmatter.tags.length > 0 && (
              <>
                <span>·</span>
                <div className="flex flex-wrap gap-1">
                  {article.frontmatter.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-muted px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>

          <hr />

          <MDXRemote
            source={article.content}
            components={mdxComponents}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [
                  rehypeSlug,
                  [rehypePrettyCode, prettyCodeOptions],
                  [rehypeAutolinkHeadings, { behavior: 'wrap' }]
                ]
              },
              blockJS: false
            }}
          />
        </div>

        <PrevNext
          prev={
            prev
              ? {
                  href: `/${locale}/cours/${prev.slug.join('/')}`,
                  title: prev.frontmatter.title
                }
              : null
          }
          next={
            next
              ? {
                  href: `/${locale}/cours/${next.slug.join('/')}`,
                  title: next.frontmatter.title
                }
              : null
          }
          prevLabel={t('previous')}
          nextLabel={t('next')}
        />
      </article>

      <aside className="hidden w-56 shrink-0 lg:block">
        <TableOfContents toc={toc} label={t('onThisPage')} />
      </aside>
    </div>
  );
}
