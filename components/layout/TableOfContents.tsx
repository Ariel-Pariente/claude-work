'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import type { TocEntry } from '@/lib/types';

export function TableOfContents({
  toc,
  label
}: {
  toc: TocEntry[];
  label: string;
}) {
  const [activeId, setActiveId] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (toc.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '0% 0% -70% 0%', threshold: 0 }
    );

    toc.forEach((entry) => {
      const el = document.getElementById(entry.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [toc]);

  if (toc.length === 0) return null;

  return (
    <div className="sticky top-24 text-sm">
      <div className="mb-3 font-semibold">{label}</div>
      <ul className="flex flex-col gap-1 border-l">
        {toc.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              className={cn(
                '-ml-px block border-l border-transparent py-1 transition-colors',
                entry.depth === 3 ? 'pl-6' : 'pl-3',
                activeId === entry.id
                  ? 'border-primary font-medium text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {entry.value}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
