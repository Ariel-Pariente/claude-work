import { getAllArticles, getModule } from './content';
import type { CategoryNode } from './types';

const CATEGORY_LABELS_FR: Record<string, string> = {
  introduction: 'Introduction',
  'claude-ai': 'Claude.ai',
  api: 'API',
  'claude-code': 'Claude Code',
  'mcp-et-skills': 'MCP & Skills'
};

const CATEGORY_LABELS_EN: Record<string, string> = {
  introduction: 'Introduction',
  'claude-ai': 'Claude.ai',
  api: 'API',
  'claude-code': 'Claude Code',
  'mcp-et-skills': 'MCP & Skills'
};

export function categoryLabel(slug: string, locale: string): string {
  const map = locale === 'en' ? CATEGORY_LABELS_EN : CATEGORY_LABELS_FR;
  return map[slug] ?? slug.replace(/-/g, ' ');
}

export function buildNavigation(
  locale: string,
  moduleId: string
): CategoryNode[] {
  const articles = getAllArticles(locale, moduleId);
  const byCategory = new Map<string, CategoryNode>();

  for (const article of articles) {
    const key = article.categorySlug;
    if (!byCategory.has(key)) {
      byCategory.set(key, {
        slug: key,
        label: categoryLabel(key, locale),
        order: article.categoryOrder,
        articles: []
      });
    }
    const node = byCategory.get(key)!;
    node.articles.push({
      slug: article.slug,
      title: article.frontmatter.title,
      description: article.frontmatter.description,
      order: article.frontmatter.order,
      href: `/${locale}/cours/${article.slug.join('/')}`,
      lastUpdated: article.frontmatter.lastUpdated,
      level: article.frontmatter.level,
      estimatedReadingTime: article.estimatedReadingTime
    });
  }

  const categories = Array.from(byCategory.values()).sort(
    (a, b) => a.order - b.order
  );
  for (const c of categories) {
    c.articles.sort((a, b) => a.order - b.order);
  }
  return categories;
}

export function moduleNavTitle(locale: string, moduleId: string): string {
  const mod = getModule(locale, moduleId);
  return mod?.meta.title ?? moduleId;
}
