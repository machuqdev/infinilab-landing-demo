import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./i18n/request.ts')

const BACKEND_URL = (process.env.BACKEND_URL || '').replace(/\/+$/, '')
const BACKEND_BASE = BACKEND_URL.replace(/\/api\/v1\/?$/, '').replace(/\/+$/, '')

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    viewTransition: true,
  },
  async rewrites() {
    if (!BACKEND_URL) return []
    return [
      {
        source: '/api/v1/:path*',
        destination: `${BACKEND_BASE}/api/v1/:path*`,
      },
      {
        source: '/api/:path*',
        destination: `${BACKEND_URL}/:path*`,
      },
    ]
  },
}

export default withNextIntl(nextConfig)
