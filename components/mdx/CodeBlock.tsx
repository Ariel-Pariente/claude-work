'use client';

import * as React from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface CodeBlockProps {
  language?: string;
  filename?: string;
  children: React.ReactNode;
}

export function CodeBlock({ language, filename, children }: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  const handleCopy = () => {
    const text = ref.current?.innerText ?? '';
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="my-6 overflow-hidden rounded-lg border bg-card">
      {(filename || language) && (
        <div className="flex items-center justify-between border-b bg-muted/50 px-4 py-2 text-xs">
          <span className="font-mono text-muted-foreground">
            {filename ?? language}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded px-2 py-1 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3" /> Copié
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" /> Copier
              </>
            )}
          </button>
        </div>
      )}
      <div ref={ref} className={cn('overflow-x-auto p-4 font-mono text-sm')}>
        {children}
      </div>
    </div>
  );
}
