"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Globe, Check, ChevronDown } from "lucide-react";
import { locales, localeCookieName, localeFlags, localeLabels, type Locale } from "@/i18n/config";

/**
 * Reusable language switch. Persists the choice in a cookie (read by the
 * server on every request via i18n/request.ts), then refreshes the current
 * route in place — no navigation, so the URL, scroll position, and any
 * client-side UI state are preserved.
 */
export default function LanguageSwitcher({
  className = "",
  variant = "light",
  direction = "down",
  iconOnly = false,
}: {
  className?: string;
  variant?: "light" | "dark";
  direction?: "down" | "up";
  iconOnly?: boolean;
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations("common.language");
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const selectLocale = (next: Locale) => {
    if (next === locale) {
      setOpen(false);
      return;
    }
    // 1 year, available site-wide.
    document.cookie = `${localeCookieName}=${next}; path=/; max-age=31536000; samesite=lax`;
    setOpen(false);
    startTransition(() => {
      router.refresh();
    });
  };

  const isDark = variant === "dark";

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setTimeout(() => setOpen(false), 200)}
        aria-label={t("label")}
        aria-expanded={open}
        disabled={isPending}
        className={
          iconOnly
            ? `flex h-9 w-9 items-center justify-center rounded-full transition disabled:opacity-60 ${
                isDark
                  ? "border border-slate-700 bg-slate-900/70 text-slate-300 hover:border-[#0052CC] hover:text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-[#0052CC] hover:text-[#0052CC] shadow-xs"
              }`
            : `flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition disabled:opacity-60 ${
                isDark
                  ? "border border-slate-700 bg-slate-900/60 text-slate-300 hover:border-[#0052CC] hover:text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-[#0052CC] hover:text-[#0052CC]"
              }`
        }
      >
        <Globe size={17} />
        {!iconOnly && (
          <>
            <span aria-hidden="true">{localeFlags[locale]}</span>
            <span className="hidden sm:inline">{localeLabels[locale]}</span>
            <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
          </>
        )}
      </button>

      {open && (
        <div
          className={`absolute right-0 z-50 w-44 overflow-hidden rounded-2xl border py-1.5 shadow-2xl ${
            direction === "up" ? "bottom-full mb-2" : "top-full mt-2"
          } ${
            isDark
              ? "border-slate-800 bg-[#0f172a] text-slate-200 shadow-black/60"
              : "border-slate-200 bg-white text-slate-700 shadow-black/10"
          }`}
        >
          {locales.map((code) => (
            <button
              key={code}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                selectLocale(code);
              }}
              className={`flex w-full items-center justify-between gap-2 px-4 py-2.5 text-sm transition ${
                code === locale
                  ? isDark
                    ? "bg-blue-950/60 font-semibold text-[#3b82f6]"
                    : "bg-blue-50/60 font-semibold text-[#0052CC]"
                  : isDark
                  ? "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <span className="flex items-center gap-2">
                <span aria-hidden="true">{localeFlags[code]}</span>
                {localeLabels[code]}
              </span>
              {code === locale && <Check size={14} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
