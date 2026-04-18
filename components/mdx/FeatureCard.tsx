import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FeatureCardProps {
  title: string;
  description: string;
  href?: string;
  icon?: React.ReactNode;
}

export function FeatureCard({ title, description, href, icon }: FeatureCardProps) {
  const content = (
    <div
      className={cn(
        'group flex h-full flex-col gap-2 rounded-lg border bg-card p-5 transition-colors',
        href && 'hover:border-primary'
      )}
    >
      <div className="flex items-center gap-2">
        {icon && <div className="text-primary">{icon}</div>}
        <h3 className="font-semibold">{title}</h3>
      </div>
      <p className="flex-1 text-sm text-muted-foreground">{description}</p>
      {href && (
        <div className="flex items-center gap-1 text-sm text-primary">
          <span>En savoir plus</span>
          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
        </div>
      )}
    </div>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}
