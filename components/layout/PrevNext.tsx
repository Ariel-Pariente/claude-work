import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export interface PrevNextLink {
  href: string;
  title: string;
}

export function PrevNext({
  prev,
  next,
  prevLabel,
  nextLabel
}: {
  prev: PrevNextLink | null;
  next: PrevNextLink | null;
  prevLabel: string;
  nextLabel: string;
}) {
  return (
    <div className="mt-12 grid gap-4 border-t pt-6 sm:grid-cols-2">
      {prev ? (
        <Link
          href={prev.href}
          className="group flex flex-col gap-1 rounded-lg border p-4 transition-colors hover:border-primary"
        >
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <ArrowLeft className="h-3 w-3" />
            {prevLabel}
          </div>
          <div className="font-medium">{prev.title}</div>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={next.href}
          className="group flex flex-col items-end gap-1 rounded-lg border p-4 text-right transition-colors hover:border-primary"
        >
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            {nextLabel}
            <ArrowRight className="h-3 w-3" />
          </div>
          <div className="font-medium">{next.title}</div>
        </Link>
      ) : (
        <div />
      )}
    </div>
  );
}
