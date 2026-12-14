import type { Metadata } from "next";
import { localeBcp47, locales, type Locale } from "@/i18n/config";

export const SITE_CONFIG = {
  name: "Infinilab",
  legalName: "Infinilab Co., Ltd.",
  url: "https://infinilab.vn",
  ogImage: "/images/brand/logo-color.png",
  email: "contact@infinilab.asia",
  phone: "+84 28 0000 0000",
  address: {
    streetAddress: "Hà Nội, Việt Nam",
    addressLocality: "Hà Nội",
    addressCountry: "VN",
  },
  socials: {
    linkedin: "https://www.linkedin.com/company/infinilab",
    github: "https://github.com/infinilab-asia",
    twitter: "https://twitter.com/infinilab_asia",
    tiktok: "https://www.tiktok.com/@infinilab.vn",
    facebook: "https://www.facebook.com/InfiniLabTech",
  },
  defaultTitles: {
    en: "Infinilab | Global AI-Powered Software Engineering & Blockchain Solutions",
    vi: "Infinilab | Giải Pháp Công Nghệ AI & Blockchain Hàng Đầu",
  },
  defaultDescriptions: {
    en: "Infinilab delivers elite AI-driven software engineering, enterprise blockchain systems, scalable web & mobile apps, game development, and IoT solutions for global businesses.",
    vi: "Infinilab cung cấp dịch vụ phát triển phần mềm ứng dụng AI, giải pháp blockchain doanh nghiệp, ứng dụng web & di động, phát triển game và IoT chất lượng cao.",
  },
  keywords: [
    "Infinilab",
    "AI Software Engineering",
    "Blockchain Solutions",
    "Generative AI Development",
    "Web Application Development",
    "Mobile App Development",
    "Enterprise Software",
    "Game Development",
    "IoT Solutions",
    "Phát triển phần mềm AI",
    "Lập trình Blockchain",
    "Gia công phần mềm",
    "Custom Software Development Asia",
  ],
} as const;

interface ConstructMetadataParams {
  title?: string;
  description?: string;
  path?: string;
  locale?: Locale;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
}

/**
 * Builds standard, strongly-typed Metadata for Next.js pages.
 */
export function constructMetadata({
  title,
  description,
  path = "",
  locale = "en",
  image = SITE_CONFIG.ogImage,
  noIndex = false,
  keywords = [],
}: ConstructMetadataParams = {}): Metadata {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const pageUrl = `${SITE_CONFIG.url}${cleanPath === "/" ? "" : cleanPath}`;
  const resolvedTitle = title
    ? `${title} | ${SITE_CONFIG.name}`
    : SITE_CONFIG.defaultTitles[locale] || SITE_CONFIG.defaultTitles.en;
  const resolvedDescription =
    description ||
    SITE_CONFIG.defaultDescriptions[locale] ||
    SITE_CONFIG.defaultDescriptions.en;

  const combinedKeywords = Array.from(
    new Set([...keywords, ...SITE_CONFIG.keywords]),
  ).join(", ");

  // Generate hreflang alternates pointing back at same path for supported locales
  const languageAlternates = Object.fromEntries(
    locales.map((code) => [localeBcp47[code], pageUrl]),
  );

  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title: resolvedTitle,
    description: resolvedDescription,
    keywords: combinedKeywords,
    authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.legalName,
    applicationName: SITE_CONFIG.name,
    icons: {
      icon: [
        { url: '/icon-48x48.png', sizes: '48x48', type: 'image/png' },
        { url: '/icon-96x96.png', sizes: '96x96', type: 'image/png' },
        { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
        { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
      ],
      shortcut: '/favicon.ico',
      apple: [
        { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      ],
    },
    alternates: {
      canonical: pageUrl,
      languages: {
        ...languageAlternates,
        "x-default": pageUrl,
      },
    },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: resolvedTitle,
        },
      ],
      locale: localeBcp47[locale],
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => localeBcp47[l]),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [image],
      creator: "@infinilab_asia",
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    category: "technology",
  };
}
