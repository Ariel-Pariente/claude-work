import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { frontmatterSchema, type Article } from './types';

const CONTENT_ROOT = path.join(process.cwd(), 'content');

const FILE_RE = /^(\d{2})-([a-z0-9-]+)\.mdx$/;
const DIR_RE = /^(\d{2})-([a-z0-9-]+)$/;

export interface RawEntry {
  locale: string;
  categorySlug: string;
  categoryOrder: number;
  articleSlug: string;
  articleOrder: number;
  filePath: string;
}

function readLocaleDir(locale: string): RawEntry[] {
  const localeDir = path.join(CONTENT_ROOT, locale);
  if (!fs.existsSync(localeDir)) return [];

  const entries: RawEntry[] = [];
  const categories = fs
    .readdirSync(localeDir, { withFileTypes: true })
    .filter((d) => d.isDirectory());

  for (const cat of categories) {
    const catMatch = cat.name.match(DIR_RE);
    if (!catMatch) continue;
    const [, catOrderStr, categorySlug] = catMatch;
    const categoryOrder = parseInt(catOrderStr, 10);

    const catPath = path.join(localeDir, cat.name);
    const files = fs
      .readdirSync(catPath)
      .filter((f) => f.endsWith('.mdx'));

    for (const file of files) {
      const fileMatch = file.match(FILE_RE);
      if (!fileMatch) {
        throw new Error(
          `Invalid filename "${file}" in ${catPath}. Expected NN-slug.mdx`
        );
      }
      const [, orderStr, articleSlug] = fileMatch;
      entries.push({
        locale,
        categorySlug,
        categoryOrder,
        articleSlug,
        articleOrder: parseInt(orderStr, 10),
        filePath: path.join(catPath, file)
      });
    }
  }
  return entries;
}

function parseArticle(entry: RawEntry): Article {
  const raw = fs.readFileSync(entry.filePath, 'utf8');
  const parsed = matter(raw);
  const validated = frontmatterSchema.safeParse(parsed.data);
  if (!validated.success) {
    throw new Error(
      `Invalid frontmatter in ${entry.filePath}:\n${validated.error.toString()}`
    );
  }
  return {
    slug: [entry.categorySlug, entry.articleSlug],
    locale: entry.locale,
    filePath: entry.filePath,
    frontmatter: validated.data,
    content: parsed.content,
    categorySlug: entry.categorySlug,
    categoryOrder: entry.categoryOrder
  };
}

export function getAllArticles(locale: string): Article[] {
  const entries = readLocaleDir(locale);
  const articles = entries.map(parseArticle);
  articles.sort((a, b) => {
    if (a.categoryOrder !== b.categoryOrder)
      return a.categoryOrder - b.categoryOrder;
    return a.frontmatter.order - b.frontmatter.order;
  });
  return articles;
}

export function getArticleBySlug(
  locale: string,
  slug: string[]
): Article | null {
  if (slug.length !== 2) return null;
  const [categorySlug, articleSlug] = slug;
  const articles = getAllArticles(locale);
  return (
    articles.find(
      (a) =>
        a.categorySlug === categorySlug && a.slug[1] === articleSlug
    ) ?? null
  );
}

export function getArticleWithFallback(
  locale: string,
  fallbackLocale: string,
  slug: string[]
): { article: Article; fallback: boolean } | null {
  const primary = getArticleBySlug(locale, slug);
  if (primary) return { article: primary, fallback: false };
  if (locale === fallbackLocale) return null;
  const fallback = getArticleBySlug(fallbackLocale, slug);
  if (!fallback) return null;
  return { article: fallback, fallback: true };
}

export function getAllArticleSlugs(locale: string): string[][] {
  return getAllArticles(locale).map((a) => a.slug);
}

export function getAdjacentArticles(
  locale: string,
  slug: string[]
): { prev: Article | null; next: Article | null } {
  const articles = getAllArticles(locale);
  const i = articles.findIndex(
    (a) => a.slug[0] === slug[0] && a.slug[1] === slug[1]
  );
  if (i === -1) return { prev: null, next: null };
  return {
    prev: i > 0 ? articles[i - 1] : null,
    next: i < articles.length - 1 ? articles[i + 1] : null
  };
}
