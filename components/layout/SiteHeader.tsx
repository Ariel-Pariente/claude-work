import * as React from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSwitcher } from './LanguageSwitcher';
import { SearchDialog } from './SearchDialog';
import { SinkkaiLogo } from '@/components/brand/SinkkaiLogo';

export function SiteHeader({ locale }: { locale: string }) {
  const t = useTranslations('nav');

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="container flex h-14 items-center gap-6">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center text-foreground transition-colors duration-150 ease-sinkkai hover:text-[hsl(var(--accent))]"
        >
          <SinkkaiLogo size="md" />
        </Link>
        <nav className="hidden items-center gap-5 text-sm md:flex">
          <Link
            href={`/${locale}/cours`}
            className="text-[hsl(var(--text-secondary))] transition-colors duration-150 ease-sinkkai hover:text-foreground"
          >
            {t('courses')}
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-1">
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
