'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { CategoryNode } from '@/lib/types';

export function Sidebar({
  categories,
  moduleTitle,
  backHref,
  backLabel
}: {
  categories: CategoryNode[];
  moduleTitle?: string;
  backHref?: string;
  backLabel?: string;
}) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-6 text-sm">
      {(moduleTitle || backHref) && (
        <div className="flex flex-col gap-1 border-b pb-3">
          {backHref && backLabel && (
            <Link
              href={backHref}
              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              <ChevronLeft className="h-3 w-3" />
              {backLabel}
            </Link>
          )}
          {moduleTitle && (
            <div className="font-semibold">{moduleTitle}</div>
          )}
        </div>
      )}
      {categories.map((cat) => (
        <div key={cat.slug}>
          <div className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {cat.label}
          </div>
          <ul className="flex flex-col gap-0.5">
            {cat.articles.map((a) => {
              const active = pathname === a.href;
              return (
                <li key={a.slug.join('/')}>
                  <Link
                    href={a.href}
                    className={cn(
                      'block rounded-md px-2 py-1.5 transition-colors hover:bg-accent',
                      active
                        ? 'bg-accent font-medium text-accent-foreground'
                        : 'text-muted-foreground'
                    )}
                  >
                    {a.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
