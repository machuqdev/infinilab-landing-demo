import { SITE_CONFIG } from './seo'

export interface FAQItem {
  question: string
  answer: string
}

export interface BreadcrumbItem {
  name: string
  url: string
}

export interface ServiceSchemaProps {
  name: string
  description: string
  serviceType: string
  url?: string
  image?: string
}

/**
 * Generates JSON-LD schema for Organization (Corporation)
 */
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: SITE_CONFIG.url,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_CONFIG.url}/icon-512x512.png`,
      width: '512',
      height: '512',
    },
    image: `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`,
    description: SITE_CONFIG.defaultDescriptions.en,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.streetAddress,
      addressLocality: SITE_CONFIG.address.addressLocality,
      addressCountry: SITE_CONFIG.address.addressCountry,
    },
    sameAs: [
      SITE_CONFIG.socials.linkedin,
      SITE_CONFIG.socials.github,
      SITE_CONFIG.socials.twitter,
      SITE_CONFIG.socials.facebook,
    ],
    knowsAbout: [
      'Artificial Intelligence',
      'Generative AI',
      'Blockchain Engineering',
      'Smart Contracts',
      'Web Application Development',
      'Mobile Application Development',
      'IoT Systems',
      'Game Development',
      'Cloud Architecture',
    ],
  }
}

/**
 * Generates JSON-LD schema for WebSite
 */
export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.url}/#website`,
    url: SITE_CONFIG.url,
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.defaultDescriptions.en,
    publisher: {
      '@id': `${SITE_CONFIG.url}/#organization`,
    },
    inLanguage: ['en-US', 'vi-VN'],
  }
}

/**
 * Generates JSON-LD schema for specific services (AI, Blockchain, Web, etc.)
 */
export function generateServiceSchema({
  name,
  description,
  serviceType,
  url,
  image = SITE_CONFIG.ogImage,
}: ServiceSchemaProps) {
  const serviceUrl = url ? `${SITE_CONFIG.url}${url.startsWith('/') ? url : `/${url}`}` : SITE_CONFIG.url
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType,
    url: serviceUrl,
    image,
    provider: {
      '@id': `${SITE_CONFIG.url}/#organization`,
    },
    areaServed: {
      '@type': 'GeoShape',
      name: 'Worldwide',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Software Engineering Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name,
          },
        },
      ],
    },
  }
}

/**
 * Generates JSON-LD schema for FAQPage (vital for AEO & Google rich snippets)
 */
export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

/**
 * Generates JSON-LD schema for Breadcrumbs
 */
export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_CONFIG.url}${item.url.startsWith('/') ? item.url : `/${item.url}`}`,
    })),
  }
}
