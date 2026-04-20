import Link from 'next/link';
import { Nunito, Quicksand } from 'next/font/google';
import { ArrowRight, Clock, FileText } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MetaRow } from '@/components/ui/meta-row';
import { DotGrid } from '@/components/layout/DotGrid';
import { getAllModules } from '@/lib/content';
import { levelBadgeVariant } from '@/lib/ui';
import { cn } from '@/lib/utils';

const fontHomeSans = Nunito({
  subsets: ['latin'],
  variable: '--font-home-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700']
});

const fontHomeDisplay = Quicksand({
  subsets: ['latin'],
  variable: '--font-home-display',
  display: 'swap',
  weight: ['500', '600', '700']
});

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('home');
  const tLevel = await getTranslations('level');
  const tCatalog = await getTranslations('catalog');

  const modules = getAllModules(locale)
    .filter((m) => m.meta.status !== 'draft')
    .slice(0, 4);

  return (
    <main
      className={cn(
        fontHomeSans.variable,
        fontHomeDisplay.variable,
        'sinkkai-home bg-background text-foreground'
      )}
    >
      {/* ---------- HERO with dot grid ---------- */}
      <section className="relative overflow-hidden border-b border-border">
        <DotGrid />
        <div className="container relative pt-24 pb-20 sm:pt-32 sm:pb-28">
          <div className="mx-auto max-w-3xl text-center">
            <h1
              className="font-display text-5xl font-semibold leading-[1.08] text-foreground sm:text-6xl lg:text-[4.25rem]"
            >
              {t('heroTitle')}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg font-medium leading-relaxed text-[hsl(var(--text-secondary))] sm:text-xl">
              {t('heroSubtitle')}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="rounded-full px-8 text-base font-semibold">
                <Link href={`/${locale}/cours`}>
                  {t('ctaBrowse')}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FEATURED COURSES ---------- */}
      <section className="container py-20 sm:py-24">
        <div className="mx-auto mb-10 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
            {t('featuredTitle')}
          </h2>
        </div>
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
          {modules.map((mod) => {
            const dimmed = mod.meta.status === 'coming-soon';
            const href = `/${locale}/cours/${mod.id}`;
            const inner = (
              <Card
                interactive={!dimmed}
                className={dimmed ? 'rounded-2xl border-dashed opacity-60' : 'h-full rounded-2xl shadow-sm shadow-[hsl(28_28%_18%/0.06)]'}
              >
                <CardHeader>
                  <div className="mb-2 flex items-center gap-2">
                    <Badge variant={levelBadgeVariant(mod.meta.level)}>
                      {tLevel(mod.meta.level)}
                    </Badge>
                    {dimmed && (
                      <Badge variant="status-coming-soon">
                        {tCatalog('comingSoonTitle')}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl">{mod.meta.title}</CardTitle>
                  <CardDescription className="line-clamp-3">
                    {mod.meta.description}
                  </CardDescription>
                  <MetaRow
                    className="mt-4"
                    items={[
                      mod.meta.estimatedDuration && (
                        <>
                          <Clock className="h-3.5 w-3.5" />
                          {mod.meta.estimatedDuration}
                        </>
                      ),
                      <>
                        <FileText className="h-3.5 w-3.5" />
                        {tCatalog('articlesCount', { count: mod.articleCount })}
                      </>
                    ]}
                  />
                </CardHeader>
              </Card>
            );
            return dimmed ? (
              <div key={mod.id}>{inner}</div>
            ) : (
              <Link key={mod.id} href={href} className="block">
                {inner}
              </Link>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" className="rounded-full px-8 font-semibold">
            <Link href={`/${locale}/cours`}>
              {t('ctaBrowse')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* ---------- WHY ---------- */}
      <section className="border-t border-border">
        <div className="container py-20 sm:py-24">
          <div className="mx-auto mb-12 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
              {t('whyTitle')}
            </h2>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-3">
            {[
              { title: t('whyMissionTitle'), desc: t('whyMissionDesc') },
              { title: t('whyApproachTitle'), desc: t('whyApproachDesc') },
              { title: t('whyStructuredTitle'), desc: t('whyStructuredDesc') }
            ].map((item, i) => (
              <div
                key={i}
                className="border-l border-border pl-6"
              >
                <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[hsl(var(--text-tertiary))]">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[hsl(var(--text-secondary))]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
