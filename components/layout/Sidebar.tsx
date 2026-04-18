'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import type { CategoryNode } from '@/lib/types';

export function Sidebar({ categories }: { categories: CategoryNode[] }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-6 text-sm">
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
