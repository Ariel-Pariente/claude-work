import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ['ts', 'tsx'],
  experimental: {
    mdxRs: false
  },
  async redirects() {
    return [
      {
        source: '/:locale(fr|en)/docs',
        destination: '/:locale/cours/claude',
        permanent: true
      },
      {
        source: '/:locale(fr|en)/docs/:slug*',
        destination: '/:locale/cours/claude/:slug*',
        permanent: true
      }
    ];
  }
};

export default withNextIntl(nextConfig);
