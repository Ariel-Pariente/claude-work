import Link from 'next/link';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { buildNavigation } from '@/lib/navigation';

export default async function DocsIndex({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('nav');
  const categories = buildNavigation(locale);

  return (
    <div className="prose-doc">
      <h1>{t('docs')}</h1>
      <div className="mt-8 flex flex-col gap-10">
        {categories.map((cat) => (
          <section key={cat.slug}>
            <h2>{cat.label}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {cat.articles.map((a) => (
                <Link key={a.slug.join('/')} href={a.href}>
                  <Card className="h-full transition-colors hover:border-primary">
                    <CardHeader>
                      <CardTitle className="text-base">{a.title}</CardTitle>
                      <CardDescription>{a.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
