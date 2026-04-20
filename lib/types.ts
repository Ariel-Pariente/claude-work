import { z } from 'zod';

export const levelSchema = z.enum(['beginner', 'intermediate', 'advanced']);
export type Level = z.infer<typeof levelSchema>;

export const moduleStatusSchema = z.enum(['draft', 'published', 'coming-soon']);
export type ModuleStatus = z.infer<typeof moduleStatusSchema>;

const iconSchema = z
  .string()
  .regex(
    /^[A-Z][a-zA-Z0-9]*$/,
    'icon must be a lucide-react component name (PascalCase). Emojis forbidden. See https://lucide.dev/icons/'
  )
  .optional();

const ogImageSchema = z
  .string()
  .regex(
    /^\/[^\s]+\.(png|jpg|jpeg|webp)$/,
    'ogImage must be a /public path (.png|.jpg|.jpeg|.webp)'
  )
  .optional();

export const moduleSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, 'id must be kebab-case'),
  title: z.string().min(1),
  description: z.string().min(1),
  order: z.number().int().nonnegative(),
  icon: iconSchema,
  level: levelSchema.default('beginner'),
  prerequisites: z.array(z.string()).default([]),
  estimatedDuration: z.string().default(''),
  tags: z.array(z.string()).default([]),
  status: moduleStatusSchema.default('draft'),
  ogImage: ogImageSchema,
  lastUpdated: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'lastUpdated must be YYYY-MM-DD')
});
export type ModuleMeta = z.infer<typeof moduleSchema>;

export const frontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  order: z.number().int().nonnegative(),
  lastUpdated: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'lastUpdated must be YYYY-MM-DD'),
  version: z.string().optional(),
  tags: z.array(z.string()).default([]),
  level: levelSchema.optional(),
  prerequisites: z.array(z.string()).default([]),
  ogImage: ogImageSchema
});
export type Frontmatter = z.infer<typeof frontmatterSchema>;

export interface Article {
  slug: string[];
  moduleId: string;
  locale: string;
  filePath: string;
  frontmatter: Frontmatter;
  content: string;
  categorySlug: string;
  categoryOrder: number;
  estimatedReadingTime: number;
}

export interface ArticleNode {
  slug: string[];
  title: string;
  description: string;
  order: number;
  href: string;
  lastUpdated: string;
  level?: Level;
  estimatedReadingTime: number;
}

export interface CategoryNode {
  slug: string;
  label: string;
  order: number;
  articles: ArticleNode[];
}

export interface Module {
  id: string;
  locale: string;
  filePath: string;
  meta: ModuleMeta;
  body: string;
  articleCount: number;
  categories: CategoryNode[];
}

export interface TocEntry {
  depth: number;
  value: string;
  id: string;
}

export interface SearchDoc {
  locale: string;
  moduleId: string;
  slug: string[];
  href: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  content: string;
}
