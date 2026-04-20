import * as React from 'react';
import { cn } from '@/lib/utils';

export function MetaRow({
  items,
  className
}: {
  items: Array<React.ReactNode | null | undefined>;
  className?: string;
}) {
  const filtered = items.filter(Boolean) as React.ReactNode[];
  if (filtered.length === 0) return null;
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[hsl(var(--text-tertiary))]',
        className
      )}
    >
      {filtered.map((item, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span aria-hidden="true" className="select-none">·</span>}
          <span className="inline-flex items-center gap-1">{item}</span>
        </React.Fragment>
      ))}
    </div>
  );
}
