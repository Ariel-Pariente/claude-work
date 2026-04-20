import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { RouteThemeScope } from '@/components/layout/RouteThemeScope';
import { SinkkaiLogo } from '@/components/brand/SinkkaiLogo';
import { routing } from '@/i18n/routing';
import '../globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://claude-docs.example.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Sinkkai — Plateforme de formation IA',
    template: '%s | Sinkkai'
  },
  description:
    "Plateforme de formation à l'IA : modèles, API, agents, RAG, outils. Cours pratiques, toujours à jour.",
  openGraph: {
    type: 'website',
    siteName: 'Sinkkai'
  },
  twitter: {
    card: 'summary_large_image'
  }
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as never)) notFound();
  setRequestLocale(locale);

  const messages = await getMessages();
  const tSite = await getTranslations({ locale, namespace: 'site' });

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${inter.variable} ${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}
      >
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <RouteThemeScope className="flex min-h-screen flex-col">
              <SiteHeader locale={locale} />
              <div className="flex-1">{children}</div>
              <footer className="border-t">
                <div className="container flex flex-col items-start gap-2 py-10 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                    href={`/${locale}`}
                    className="group inline-flex items-center text-foreground"
                  >
                    <SinkkaiLogo size="sm" />
                  </Link>
                  <p className="text-sm text-[hsl(var(--text-tertiary))]">
                    {tSite('tagline')}
                  </p>
                </div>
              </footer>
            </RouteThemeScope>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
