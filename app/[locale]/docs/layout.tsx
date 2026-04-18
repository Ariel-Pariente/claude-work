import { setRequestLocale } from 'next-intl/server';
import { Sidebar } from '@/components/layout/Sidebar';
import { buildNavigation } from '@/lib/navigation';

export default async function DocsLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const categories = buildNavigation(locale);

  return (
    <div className="container flex gap-8 py-8">
      <aside className="sticky top-20 hidden h-[calc(100vh-6rem)] w-60 shrink-0 overflow-y-auto md:block">
        <Sidebar categories={categories} />
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
