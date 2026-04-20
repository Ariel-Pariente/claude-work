'use client';

import * as React from 'react';
import Link from 'next/link';
import { Search, Clock, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Level, ModuleStatus } from '@/lib/types';
import { levelBadgeVariant } from '@/lib/ui';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MetaRow } from '@/components/ui/meta-row';

export interface CatalogModule {
  id: string;
  href: string;
  title: string;
  description: string;
  icon: string;
  level: Level;
  status: ModuleStatus;
  estimatedDuration: string;
  tags: string[];
  articleCount: number;
  articlesCountLabel: string;
}

interface Labels {
  searchPlaceholder: string;
  filterByLevel: string;
  filterByTag: string;
  all: string;
  noResults: string;
  comingSoonTitle: string;
  comingSoonDesc: string;
  levels: Record<Level, string>;
}

export function CatalogGrid({
  modules,
  labels
}: {
  modules: CatalogModule[];
  labels: Labels;
}) {
  const [query, setQuery] = React.useState('');
  const [level, setLevel] = React.useState<Level | 'all'>('all');
  const [tag, setTag] = React.useState<string>('all');

  const allTags = React.useMemo(() => {
    const set = new Set<string>();
    for (const m of modules) m.tags.forEach((t) => set.add(t));
    return ['all', ...Array.from(set).sort()];
  }, [modules]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return modules.filter((m) => {
      if (level !== 'all' && m.level !== level) return false;
      if (tag !== 'all' && !m.tags.includes(tag)) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [modules, query, level, tag]);

  const published = filtered.filter((m) => m.status === 'published');
  const comingSoon = filtered.filter((m) => m.status === 'coming-soon');

  const selectClass =
    'h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent))] focus-visible:ring-offset-2 focus-visible:ring-offset-background';

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-2 rounded-md border border-border bg-background px-3 focus-within:border-[hsl(var(--accent)/0.5)]">
          <Search className="h-4 w-4 text-[hsl(var(--text-tertiary))]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            className="h-10 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-[hsl(var(--text-tertiary))]"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as Level | 'all')}
            className={selectClass}
            aria-label={labels.filterByLevel}
          >
            <option value="all">
              {labels.filterByLevel} · {labels.all}
            </option>
            <option value="beginner">{labels.levels.beginner}</option>
            <option value="intermediate">{labels.levels.intermediate}</option>
            <option value="advanced">{labels.levels.advanced}</option>
          </select>
          <select
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className={selectClass}
            aria-label={labels.filterByTag}
          >
            {allTags.map((t) => (
              <option key={t} value={t}>
                {t === 'all' ? `${labels.filterByTag} · ${labels.all}` : t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {published.length === 0 && comingSoon.length === 0 && (
        <div className="rounded-lg border border-border p-12 text-center text-sm text-[hsl(var(--text-tertiary))]">
          {labels.noResults}
        </div>
      )}

      {published.length > 0 && (
        <section>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {published.map((m) => (
              <ModuleCard key={m.id} mod={m} labels={labels} />
            ))}
          </div>
        </section>
      )}

      {comingSoon.length > 0 && (
        <section>
          <div className="mb-6">
            <h2
              className="font-display text-xl font-semibold text-foreground"
              style={{ letterSpacing: '-0.01em' }}
            >
              {labels.comingSoonTitle}
            </h2>
            <p className="mt-1 text-sm text-[hsl(var(--text-secondary))]">
              {labels.comingSoonDesc}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {comingSoon.map((m) => (
              <ModuleCard key={m.id} mod={m} labels={labels} dimmed />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function ModuleCard({
  mod,
  labels,
  dimmed = false
}: {
  mod: CatalogModule;
  labels: Labels;
  dimmed?: boolean;
}) {
  const inner = (
    <Card
      interactive={!dimmed}
      className={cn('h-full', dimmed && 'border-dashed opacity-60')}
    >
      <CardHeader>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Badge variant={levelBadgeVariant(mod.level)}>
            {labels.levels[mod.level]}
          </Badge>
          {dimmed && (
            <Badge variant="status-coming-soon">{labels.comingSoonTitle}</Badge>
          )}
        </div>
        <CardTitle className="text-lg">{mod.title}</CardTitle>
        <CardDescription className="line-clamp-3">
          {mod.description}
        </CardDescription>
        <MetaRow
          className="mt-4"
          items={[
            mod.estimatedDuration && (
              <>
                <Clock className="h-3.5 w-3.5" />
                {mod.estimatedDuration}
              </>
            ),
            <>
              <FileText className="h-3.5 w-3.5" />
              {mod.articlesCountLabel}
            </>
          ]}
        />
      </CardHeader>
    </Card>
  );

  if (dimmed) return <div>{inner}</div>;
  return (
    <Link href={mod.href} className="block">
      {inner}
    </Link>
  );
}
