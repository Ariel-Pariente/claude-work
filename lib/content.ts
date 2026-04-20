import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import {
  frontmatterSchema,
  moduleSchema,
  type Article,
  type Module,
  type ModuleMeta
} from './types';

const CONTENT_ROOT = path.join(process.cwd(), 'content');
const WORDS_PER_MINUTE = 180;

const MODULE_DIR_RE = /^[a-z0-9-]+$/;
const CATEGORY_DIR_RE = /^(\d{2})-([a-z0-9-]+)$/;
const ARTICLE_FILE_RE = /^(\d{2})-([a-z0-9-]+)\.mdx$/;
const MODULE_FILE = '_module.mdx';

interface RawArticleEntry {
  locale: string;
  moduleId: string;
  categorySlug: string;
  categoryOrder: number;
  articleSlug: string;
  articleOrder: number;
  filePath: string;
}

function estimateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function isDirectory(p: string): boolean {
  try {
    return fs.statSync(p).isDirectory();
  } catch {
    return false;
  }
}

function listModuleDirs(locale: string): string[] {
  const localeDir = path.join(CONTENT_ROOT, locale);
  if (!fs.existsSync(localeDir)) return [];
  return fs
    .readdirSync(localeDir)
    .filter(
      (name) =>
        MODULE_DIR_RE.test(name) && isDirectory(path.join(localeDir, name))
    );
}

function readModuleArticles(
  locale: string,
  moduleId: string
): RawArticleEntry[] {
  const moduleDir = path.join(CONTENT_ROOT, locale, moduleId);
  if (!fs.existsSync(moduleDir)) return [];

  const entries: RawArticleEntry[] = [];
  const categoryNames = fs
    .readdirSync(moduleDir)
    .filter((name) => isDirectory(path.join(moduleDir, name)));

  for (const catName of categoryNames) {
    const catMatch = catName.match(CATEGORY_DIR_RE);
    if (!catMatch) continue;
    const [, catOrderStr, categorySlug] = catMatch;
    const categoryOrder = parseInt(catOrderStr, 10);

    const catPath = path.join(moduleDir, catName);
    const files = fs
      .readdirSync(catPath)
      .filter((f) => f.endsWith('.mdx') && f !== MODULE_FILE);

    for (const file of files) {
      const fileMatch = file.match(ARTICLE_FILE_RE);
      if (!fileMatch) {
        throw new Error(
          `Invalid filename "${file}" in ${catPath}. Expected NN-slug.mdx`
        );
      }
      const [, orderStr, articleSlug] = fileMatch;
      entries.push({
        locale,
        moduleId,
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

function parseArticle(entry: RawArticleEntry): Article {
  const raw = fs.readFileSync(entry.filePath, 'utf8');
  const parsed = matter(raw);
  const validated = frontmatterSchema.safeParse(parsed.data);
  if (!validated.success) {
    throw new Error(
      `Invalid frontmatter in ${entry.filePath}:\n${validated.error.toString()}`
    );
  }
  return {
    slug: [entry.moduleId, entry.categorySlug, entry.articleSlug],
    moduleId: entry.moduleId,
    locale: entry.locale,
    filePath: entry.filePath,
    frontmatter: validated.data,
    content: parsed.content,
    categorySlug: entry.categorySlug,
    categoryOrder: entry.categoryOrder,
    estimatedReadingTime: estimateReadingTime(parsed.content)
  };
}

function parseModuleMeta(
  locale: string,
  moduleId: string
): { meta: ModuleMeta; body: string; filePath: string } | null {
  const filePath = path.join(CONTENT_ROOT, locale, moduleId, MODULE_FILE);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf8');
  const parsed = matter(raw);
  const validated = moduleSchema.safeParse(parsed.data);
  if (!validated.success) {
    throw new Error(
      `Invalid _module.mdx frontmatter in ${filePath}:\n${validated.error.toString()}`
    );
  }
  if (validated.data.id !== moduleId) {
    throw new Error(
      `Module id mismatch in ${filePath}: frontmatter id="${validated.data.id}" but folder="${moduleId}". They must be identical.`
    );
  }
  return { meta: validated.data, body: parsed.content, filePath };
}

function buildCategoriesFromArticles(
  articles: Article[],
  locale: string,
  labelFor: (slug: string, locale: string) => string
) {
  const byCategory = new Map<
    string,
    { slug: string; label: string; order: number; articles: Article[] }
  >();
  for (const article of articles) {
    const key = article.categorySlug;
    if (!byCategory.has(key)) {
      byCategory.set(key, {
        slug: key,
        label: labelFor(key, locale),
        order: article.categoryOrder,
        articles: []
      });
    }
    byCategory.get(key)!.articles.push(article);
  }
  const categories = Array.from(byCategory.values()).sort(
    (a, b) => a.order - b.order
  );
  for (const c of categories) {
    c.articles.sort((a, b) => a.frontmatter.order - b.frontmatter.order);
  }
  return categories;
}

export function getAllModules(locale: string): Module[] {
  const moduleIds = listModuleDirs(locale);
  const modules: Module[] = [];

  for (const moduleId of moduleIds) {
    const parsed = parseModuleMeta(locale, moduleId);
    if (!parsed) {
      throw new Error(
        `Module "${moduleId}" (${locale}): missing ${MODULE_FILE} at content/${locale}/${moduleId}/`
      );
    }
    const entries = readModuleArticles(locale, moduleId);
    const articles = entries.map(parseArticle);

    // no label resolver at this layer — returned categories carry raw slugs; UI layer resolves labels
    const catsRaw = buildCategoriesFromArticles(articles, locale, (s) => s);
    const categories = catsRaw.map((c) => ({
      slug: c.slug,
      label: c.slug,
      order: c.order,
      articles: c.articles.map((a) => ({
        slug: a.slug,
        title: a.frontmatter.title,
        description: a.frontmatter.description,
        order: a.frontmatter.order,
        href: `/${locale}/cours/${a.slug.join('/')}`,
        lastUpdated: a.frontmatter.lastUpdated,
        level: a.frontmatter.level,
        estimatedReadingTime: a.estimatedReadingTime
      }))
    }));

    modules.push({
      id: moduleId,
      locale,
      filePath: parsed.filePath,
      meta: parsed.meta,
      body: parsed.body,
      articleCount: articles.length,
      categories
    });
  }

  modules.sort((a, b) => a.meta.order - b.meta.order);
  validateReferences(locale, modules);
  return modules;
}

export function getModule(locale: string, moduleId: string): Module | null {
  return getAllModules(locale).find((m) => m.id === moduleId) ?? null;
}

export function getModuleWithFallback(
  locale: string,
  fallbackLocale: string,
  moduleId: string
): { module: Module; fallback: boolean } | null {
  const primary = getModule(locale, moduleId);
  if (primary) return { module: primary, fallback: false };
  if (locale === fallbackLocale) return null;
  const fb = getModule(fallbackLocale, moduleId);
  if (!fb) return null;
  return { module: fb, fallback: true };
}

export function getAllArticles(locale: string, moduleId?: string): Article[] {
  const moduleIds = moduleId ? [moduleId] : listModuleDirs(locale);
  const articles: Article[] = [];
  for (const id of moduleIds) {
    const entries = readModuleArticles(locale, id);
    articles.push(...entries.map(parseArticle));
  }
  articles.sort((a, b) => {
    if (a.moduleId !== b.moduleId) return a.moduleId.localeCompare(b.moduleId);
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
  if (slug.length !== 3) return null;
  const [moduleId, categorySlug, articleSlug] = slug;
  const articles = getAllArticles(locale, moduleId);
  return (
    articles.find(
      (a) =>
        a.categorySlug === categorySlug && a.slug[2] === articleSlug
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
  const fb = getArticleBySlug(fallbackLocale, slug);
  if (!fb) return null;
  return { article: fb, fallback: true };
}

export function getAdjacentArticles(
  locale: string,
  slug: string[]
): { prev: Article | null; next: Article | null } {
  if (slug.length !== 3) return { prev: null, next: null };
  const [moduleId] = slug;
  const articles = getAllArticles(locale, moduleId);
  const i = articles.findIndex(
    (a) =>
      a.slug[0] === slug[0] && a.slug[1] === slug[1] && a.slug[2] === slug[2]
  );
  if (i === -1) return { prev: null, next: null };
  return {
    prev: i > 0 ? articles[i - 1] : null,
    next: i < articles.length - 1 ? articles[i + 1] : null
  };
}

function validateReferences(locale: string, modules: Module[]): void {
  const moduleIds = new Set(modules.map((m) => m.id));

  for (const mod of modules) {
    for (const prereq of mod.meta.prerequisites) {
      if (!moduleIds.has(prereq)) {
        throw new Error(
          `Module "${mod.id}" (${locale}): prerequisite "${prereq}" does not exist. Known modules: ${[...moduleIds].join(', ')}`
        );
      }
    }

    const articlesForModule = getAllArticles(locale, mod.id);
    const articleRelSlugs = new Set(
      articlesForModule.map((a) => `${a.categorySlug}/${a.slug[2]}`)
    );
    for (const article of articlesForModule) {
      for (const prereq of article.frontmatter.prerequisites) {
        if (!articleRelSlugs.has(prereq)) {
          throw new Error(
            `Article "${article.filePath}": prerequisite "${prereq}" not found in module "${mod.id}". Expected format "category-slug/article-slug". Known article slugs in this module: ${[...articleRelSlugs].join(', ')}`
          );
        }
      }
    }
  }
}
