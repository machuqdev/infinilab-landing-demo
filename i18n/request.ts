import { getRequestConfig } from "next-intl/server";
import { cookies, headers } from "next/headers";
import { defaultLocale, isValidLocale, localeCookieName, type Locale } from "./config";

// Every namespace lives in its own JSON file so pages only pull in the
// translations they actually render (kept small + no duplicated strings).
const namespaces = [
  "common",
  "header",
  "footer",
  "home",
  "products",
  "contact",
  "solutions",
  "notFound",
  "company",
  "industries",
  "caseStudies",
  "news",
  "careers",
  "auth",
  "hrm",
] as const;

function deepMerge(base: Record<string, unknown>, override: Record<string, unknown>) {
  const result: Record<string, unknown> = { ...base };
  for (const key of Object.keys(override)) {
    const baseVal = base[key];
    const overrideVal = override[key];
    if (
      baseVal &&
      overrideVal &&
      typeof baseVal === "object" &&
      typeof overrideVal === "object" &&
      !Array.isArray(baseVal) &&
      !Array.isArray(overrideVal)
    ) {
      result[key] = deepMerge(baseVal as Record<string, unknown>, overrideVal as Record<string, unknown>);
    } else {
      result[key] = overrideVal;
    }
  }
  return result;
}

async function loadMessages(locale: Locale) {
  const entries = await Promise.all(
    namespaces.map(async (ns) => {
      // Always load English first so any key missing from a translated file
      // silently falls back to English instead of crashing or showing a raw
      // key — the app should never break because a Vietnamese string hasn't
      // been added yet.
      const fallbackMod = await import(`../messages/${defaultLocale}/${ns}.json`);
      if (locale === defaultLocale) {
        return [ns, fallbackMod.default] as const;
      }
      const mod = await import(`../messages/${locale}/${ns}.json`);
      return [ns, deepMerge(fallbackMod.default, mod.default)] as const;
    }),
  );
  return Object.fromEntries(entries);
}

async function resolveLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get(localeCookieName)?.value;
  if (isValidLocale(cookieLocale)) return cookieLocale;

  // Fall back to the browser's Accept-Language header on first visit,
  // before any cookie has been set.
  const acceptLanguage = (await headers()).get("accept-language");
  if (acceptLanguage?.toLowerCase().startsWith("vi")) return "vi";

  return defaultLocale;
}

export default getRequestConfig(async () => {
  const locale = await resolveLocale();
  const messages = await loadMessages(locale);

  return {
    locale,
    messages,
    // Never let a missing key crash a page — fall back to English and log
    // a warning in dev so translators can catch gaps quickly.
    // English messages are always merged in underneath, so onError only
    // fires for genuinely missing keys (typos) — safe to just warn in dev.
    onError(error) {
      if (process.env.NODE_ENV !== "production") {
        console.warn("[i18n]", error.message);
      }
    },
  };
});
