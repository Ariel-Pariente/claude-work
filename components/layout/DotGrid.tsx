import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * Subtle radial-dot background. Place inside a `relative` container
 * and size it via className (e.g. `absolute inset-0`). Landing only.
 */
export function DotGrid({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn('sinkkai-dots', className)}
      {...props}
    />
  );
}
