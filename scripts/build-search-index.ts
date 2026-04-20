import fs from 'node:fs';
import path from 'node:path';
import { getAllArticles } from '../lib/content';
import { routing } from '../i18n/routing';
import type { SearchDoc } from '../lib/types';

function stripMdx(content: string): string {
  return content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_`>\-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 4000);
}

function build() {
  const docs: SearchDoc[] = [];
  for (const locale of routing.locales) {
    for (const article of getAllArticles(locale)) {
      docs.push({
        locale,
        moduleId: article.moduleId,
        slug: article.slug,
        href: `/${locale}/cours/${article.slug.join('/')}`,
        title: article.frontmatter.title,
        description: article.frontmatter.description,
        category: article.categorySlug,
        tags: article.frontmatter.tags,
        content: stripMdx(article.content)
      });
    }
  }
  const outDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(
    path.join(outDir, 'search-index.json'),
    JSON.stringify(docs)
  );
  console.log(`Wrote search-index.json with ${docs.length} entries`);
}

build();
