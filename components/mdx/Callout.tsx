import * as React from 'react';
import { Info, AlertTriangle, Lightbulb, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

type Variant = 'info' | 'warning' | 'tip' | 'danger';

const STYLES: Record<Variant, { cls: string; Icon: React.ComponentType<{ className?: string }> }> = {
  info: {
    cls: 'border-blue-500/40 bg-blue-500/5 text-blue-900 dark:text-blue-100',
    Icon: Info
  },
  warning: {
    cls: 'border-amber-500/40 bg-amber-500/5 text-amber-900 dark:text-amber-100',
    Icon: AlertTriangle
  },
  tip: {
    cls: 'border-emerald-500/40 bg-emerald-500/5 text-emerald-900 dark:text-emerald-100',
    Icon: Lightbulb
  },
  danger: {
    cls: 'border-red-500/40 bg-red-500/5 text-red-900 dark:text-red-100',
    Icon: Flame
  }
};

export interface CalloutProps {
  type?: Variant;
  title?: string;
  children: React.ReactNode;
}

export function Callout({ type = 'info', title, children }: CalloutProps) {
  const { cls, Icon } = STYLES[type];
  return (
    <div
      className={cn(
        'my-6 flex gap-3 rounded-lg border-l-4 p-4',
        cls
      )}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" />
      <div className="flex-1">
        {title && <div className="mb-1 font-semibold">{title}</div>}
        <div className="[&>p:first-child]:mt-0 [&>p:last-child]:mb-0">
          {children}
        </div>
      </div>
    </div>
  );
}
