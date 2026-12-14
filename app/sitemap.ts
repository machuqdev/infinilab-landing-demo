import type { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/seo'
import { PRODUCTS_CATALOG } from '@/lib/products-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url
  const currentDate = new Date()

  // Core high-priority landing pages
  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/solutions`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/industries`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/case-studies`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
  ]

  // Solution detail routes
  const solutionSubRoutes = [
    'ai',
    'ai-automation',
    'blockchain',
    'web',
    'web-app',
    'mobile',
    'mobile-app',
    'game-development',
    'gaming',
    'iot',
    'startup',
    'startup-hub',
    'ecommerce',
    'ready-launch',
  ].map((slug) => ({
    url: `${baseUrl}/solutions/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }))

  // Industry detail routes
  const industrySubRoutes = [
    'banking-finance',
    'retail',
    'education',
    'transportation',
    'beauty-wellness',
  ].map((slug) => ({
    url: `${baseUrl}/industries/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // Company routes
  const companyRoutes = ['about', 'why-us', 'team', 'careers'].map((slug) => ({
    url: `${baseUrl}/company/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }))

  const productRoutes = PRODUCTS_CATALOG.map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }))

  return [
    ...coreRoutes,
    ...productRoutes,
    ...solutionSubRoutes,
    ...industrySubRoutes,
    ...companyRoutes,
  ]
}
