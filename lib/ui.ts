import type { Level, ModuleStatus } from './types';

export function levelBadgeVariant(
  level: Level
): 'level-beginner' | 'level-intermediate' | 'level-advanced' {
  switch (level) {
    case 'beginner':
      return 'level-beginner';
    case 'intermediate':
      return 'level-intermediate';
    case 'advanced':
      return 'level-advanced';
  }
}

export function statusBadgeVariant(
  status: ModuleStatus
): 'default' | 'accent' | 'status-coming-soon' {
  switch (status) {
    case 'published':
      return 'accent';
    case 'draft':
      return 'default';
    case 'coming-soon':
      return 'status-coming-soon';
  }
}

/** Deprecated — kept for compatibility with any remaining callers. */
export function levelBadgeClass(level: Level): string {
  switch (level) {
    case 'beginner':
      return 'border border-border text-[hsl(var(--text-secondary))]';
    case 'intermediate':
      return 'border border-[hsl(var(--text-secondary)/0.4)] text-foreground';
    case 'advanced':
      return 'border border-[hsl(var(--accent)/0.4)] text-[hsl(var(--accent))]';
  }
}

/** Deprecated — kept for compatibility with any remaining callers. */
export function statusBadgeClass(status: ModuleStatus): string {
  switch (status) {
    case 'published':
      return 'border border-[hsl(var(--accent)/0.35)] text-[hsl(var(--accent))]';
    case 'draft':
      return 'border border-border text-[hsl(var(--text-tertiary))]';
    case 'coming-soon':
      return 'border border-dashed border-border text-[hsl(var(--text-tertiary))]';
  }
}
