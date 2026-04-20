import { notFound } from 'next/navigation';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Sidebar } from '@/components/layout/Sidebar';
import { buildNavigation } from '@/lib/navigation';
import { getModule } from '@/lib/content';
import { routing } from '@/i18n/routing';

const DEFAULT_LOCALE = routing.defaultLocale;

export default async function ModuleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; module: string }>;
}) {
  const { locale, module: moduleId } = await params;
  setRequestLocale(locale);

  const mod =
    getModule(locale, moduleId) ?? getModule(DEFAULT_LOCALE, moduleId);
  if (!mod) notFound();

  const categories = buildNavigation(locale, moduleId);
  const t = await getTranslations('nav');

  return (
    <div className="container flex gap-8 py-8">
      <aside className="sticky top-20 hidden h-[calc(100vh-6rem)] w-60 shrink-0 overflow-y-auto md:block">
        <Sidebar
          categories={categories}
          moduleTitle={mod.meta.title}
          backHref={`/${locale}/cours`}
          backLabel={t('allCourses')}
        />
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
