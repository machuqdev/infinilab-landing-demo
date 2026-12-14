/**
 * Central i18n configuration.
 *
 * The site keeps its existing (non-prefixed) URL structure — e.g. /company/about,
 * /solutions/ai-automation — instead of moving every route under /en or /vi.
 * Locale is negotiated via a cookie so the redesign didn't require moving a
 * single route file, which kept the existing app/ tree, links, and SEO paths
 * completely intact.
 */
export const locales = ["en", "vi"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeCookieName = "NEXT_LOCALE";

export const localeLabels: Record<Locale, string> = {
  en: "English",
  vi: "Tiếng Việt",
};

export const localeFlags: Record<Locale, string> = {
  en: "🇺🇸",
  vi: "🇻🇳",
};

// BCP-47 tags used for the <html lang> attribute and hreflang metadata.
export const localeBcp47: Record<Locale, string> = {
  en: "en",
  vi: "vi",
};

export function isValidLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}
