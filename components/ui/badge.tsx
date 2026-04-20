import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-mono uppercase whitespace-nowrap',
  {
    variants: {
      variant: {
        default: 'border-border text-[hsl(var(--text-secondary))]',
        accent:
          'border-[hsl(var(--accent)/0.35)] text-[hsl(var(--accent))] bg-[hsl(var(--accent)/0.05)]',
        'level-beginner':
          'border-border text-[hsl(var(--text-secondary))]',
        'level-intermediate':
          'border-[hsl(var(--text-secondary)/0.4)] text-[hsl(var(--foreground))]',
        'level-advanced':
          'border-[hsl(var(--accent)/0.4)] text-[hsl(var(--accent))]',
        'status-coming-soon':
          'border-dashed border-border text-[hsl(var(--text-tertiary))]'
      }
    },
    defaultVariants: { variant: 'default' }
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      className={cn(badgeVariants({ variant, className }))}
      style={{ letterSpacing: '0.06em' }}
      {...props}
    />
  );
}

export { badgeVariants };
