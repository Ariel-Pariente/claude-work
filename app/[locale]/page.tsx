import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { ArrowRight, Sparkles, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from '@/components/ui/card';
import { buildNavigation } from '@/lib/navigation';

export default function HomePage({
  params
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  const t = useTranslations('home');
  const categories = buildNavigation(params.locale);
  const firstArticle = categories[0]?.articles[0];

  return (
    <main className="container py-16">
      <section className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {t('heroTitle')}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          {t('heroSubtitle')}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {firstArticle && (
            <Button asChild size="lg">
              <Link href={firstArticle.href}>
                {t('ctaStart')}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
          <Button asChild size="lg" variant="outline">
            <Link href={`/${params.locale}/docs`}>{t('ctaBrowse')}</Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-4xl">
        <h2 className="mb-6 text-center text-2xl font-semibold">
          {t('pathsTitle')}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Sparkles className="h-5 w-5" />
              </div>
              <CardTitle>{t('pathBeginnerTitle')}</CardTitle>
              <CardDescription>{t('pathBeginnerDesc')}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="link" className="px-0">
                <Link href={`/${params.locale}/docs/introduction/quest-ce-que-claude`}>
                  {t('ctaStart')}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Rocket className="h-5 w-5" />
              </div>
              <CardTitle>{t('pathAdvancedTitle')}</CardTitle>
              <CardDescription>{t('pathAdvancedDesc')}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="link" className="px-0">
                <Link href={`/${params.locale}/docs/api/premiers-pas`}>
                  {t('ctaStart')}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
