import * as React from 'react';
import { cn } from '@/lib/utils';

interface SinkkaiLogoProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'wordmark' | 'wordmark-dot';
  size?: 'sm' | 'md' | 'lg';
}

const SIZE: Record<NonNullable<SinkkaiLogoProps['size']>, string> = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-2xl'
};

export function SinkkaiLogo({
  variant = 'wordmark-dot',
  size = 'md',
  className,
  ...props
}: SinkkaiLogoProps) {
  return (
    <span
      className={cn(
        'font-display font-semibold text-current',
        SIZE[size],
        className
      )}
      style={{ letterSpacing: '-0.04em' }}
      aria-label="Sinkkai"
      {...props}
    >
      Sinkkai
      {variant === 'wordmark-dot' && (
        <span
          aria-hidden="true"
          className="text-[hsl(var(--accent))]"
        >
          .
        </span>
      )}
    </span>
  );
}
