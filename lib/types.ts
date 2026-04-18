import { z } from 'zod';

export const frontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  order: z.number().int().nonnegative(),
  lastUpdated: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'lastUpdated must be YYYY-MM-DD'),
  version: z.string().optional(),
  tags: z.array(z.string()).default([])
});

export type Frontmatter = z.infer<typeof frontmatterSchema>;

export interface Article {
  slug: string[];
  locale: string;
  filePath: string;
  frontmatter: Frontmatter;
  content: string;
  categorySlug: string;
  categoryOrder: number;
}

export interface CategoryNode {
  slug: string;
  label: string;
  order: number;
  articles: ArticleNode[];
}

export interface ArticleNode {
  slug: string[];
  title: string;
  description: string;
  order: number;
  href: string;
  lastUpdated: string;
}

export interface TocEntry {
  depth: number;
  value: string;
  id: string;
}

export interface SearchDoc {
  locale: string;
  slug: string[];
  href: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  content: string;
}
