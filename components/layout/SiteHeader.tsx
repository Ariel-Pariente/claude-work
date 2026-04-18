import * as React from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { BookOpen } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSwitcher } from './LanguageSwitcher';
import { SearchDialog } from './SearchDialog';

export function SiteHeader({ locale }: { locale: string }) {
  const t = useTranslations('nav');
  const tSite = useTranslations('site');

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="container flex h-14 items-center gap-4">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2 font-semibold"
        >
          <BookOpen className="h-5 w-5 text-primary" />
          <span>{tSite('title')}</span>
        </Link>
        <nav className="hidden items-center gap-4 text-sm md:flex">
          <Link
            href={`/${locale}/docs/introduction/quest-ce-que-claude`}
            className="text-muted-foreground hover:text-foreground"
          >
            {t('docs')}
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <SearchDialog
            locale={locale}
            placeholder={t('searchPlaceholder')}
            label={t('search')}
          />
          <LanguageSwitcher currentLocale={locale} label={t('language')} />
          <ThemeToggle label={t('toggleTheme')} />
        </div>
      </div>
    </header>
  );
}
