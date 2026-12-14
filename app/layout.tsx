import Notice from '@/components/Notice'
import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getMessages } from 'next-intl/server'
import './globals.css'
import { localeBcp47, type Locale } from '@/i18n/config'
import { constructMetadata, SITE_CONFIG } from '@/lib/seo'
import { generateOrganizationSchema, generateWebSiteSchema } from '@/lib/schema'
import { AuthProvider } from '@/context/AuthContext'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale
  return constructMetadata({
    locale,
    path: '/',
  })
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0052CC',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const locale = (await getLocale()) as Locale
  const messages = await getMessages()

  const organizationSchema = generateOrganizationSchema()
  const websiteSchema = generateWebSiteSchema()

  return (
    <html lang={localeBcp47[locale]} className={`${geistSans.variable} scroll-smooth`}>
      <head>
        <link rel="icon" type="image/png" sizes="48x48" href="/icon-48x48.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/icon-96x96.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/icon-512x512.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="author" href={`${SITE_CONFIG.url}/llms.txt`} type="text/plain" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <AuthProvider>
            {children}
            <Notice />
          </AuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
