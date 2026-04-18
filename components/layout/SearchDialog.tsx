'use client';

import * as React from 'react';
import Link from 'next/link';
import Fuse from 'fuse.js';
import { Search } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { SearchDoc } from '@/lib/types';

export function SearchDialog({
  locale,
  placeholder,
  label
}: {
  locale: string;
  placeholder: string;
  label: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [docs, setDocs] = React.useState<SearchDoc[]>([]);
  const [results, setResults] = React.useState<SearchDoc[]>([]);

  React.useEffect(() => {
    if (!open) return;
    fetch('/search-index.json')
      .then((r) => r.ok ? r.json() : [])
      .then((data: SearchDoc[]) => {
        setDocs(data.filter((d) => d.locale === locale));
      })
      .catch(() => setDocs([]));
  }, [open, locale]);

  const fuse = React.useMemo(
    () =>
      new Fuse(docs, {
        keys: ['title', 'description', 'tags', 'content'],
        threshold: 0.35,
        includeScore: true
      }),
    [docs]
  );

  React.useEffect(() => {
    if (!query) {
      setResults(docs.slice(0, 8));
      return;
    }
    setResults(fuse.search(query).slice(0, 10).map((r) => r.item));
  }, [query, fuse, docs]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2" aria-label={label}>
          <Search className="h-4 w-4" />
          <span className="hidden sm:inline text-muted-foreground">{label}</span>
          <kbd className="ml-2 hidden rounded bg-muted px-1.5 py-0.5 text-xs sm:inline">
            Ctrl K
          </kbd>
        </Button>
      </DialogTrigger>
      <DialogContent className="top-[20%] max-w-2xl translate-y-0 p-0">
        <DialogTitle className="sr-only">{label}</DialogTitle>
        <div className="flex items-center border-b px-4">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="flex h-12 w-full bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="p-6 text-center text-sm text-muted-foreground">
              Aucun résultat
            </div>
          ) : (
            <ul className="flex flex-col gap-1">
              {results.map((d) => (
                <li key={d.href}>
                  <Link
                    href={d.href}
                    onClick={() => setOpen(false)}
                    className="flex flex-col gap-0.5 rounded-md px-3 py-2 hover:bg-accent"
                  >
                    <span className="text-sm font-medium">{d.title}</span>
                    <span className="line-clamp-1 text-xs text-muted-foreground">
                      {d.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
