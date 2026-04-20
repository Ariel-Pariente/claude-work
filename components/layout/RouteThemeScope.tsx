'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';

const CLAUDE_RE = /^\/[^/]+\/cours\/claude(?:\/|$)/;

export function RouteThemeScope({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const pathname = usePathname() ?? '';
  const isClaude = CLAUDE_RE.test(pathname);
  return (
    <div data-theme={isClaude ? 'claude' : undefined} className={className}>
      {children}
    </div>
  );
}
