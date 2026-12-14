"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useTranslations } from "next-intl";

const caseKeys = [
  "aiCustomerService",
  "enterpriseWeb",
  "mobileBanking",
  "defiProtocol",
  "startupAccelerator",
  "multiplayerGame",
] as const;

export default function CaseStudiesPage() {
  const t = useTranslations("caseStudies");

  return (
    <main className="bg-[var(--background)] text-[var(--foreground)]">
      <Header />

      <section className="relative overflow-hidden bg-[#0f172a] py-24">
        <div className="absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.14),transparent_40%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-sm uppercase tracking-[0.35em] text-[#7DD3FC]">
            {t("eyebrow")}
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold text-white">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-base leading-relaxed text-slate-300">
            {t("description")}
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseKeys.map((key) => (
              <Link
                key={key}
                href="/contact"
                className="group block rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-[#0052CC] hover:shadow-[0_24px_48px_-24px_rgba(0,82,204,0.2)]"
              >
                <span className="inline-flex rounded-full bg-[#EEF3FF] px-3 py-1 text-xs font-semibold text-[#0052CC]">
                  {t(`items.${key}.category`)}
                </span>
                <h3 className="mt-6 text-xl font-semibold text-slate-900 group-hover:text-[#0052CC] leading-snug">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {t(`items.${key}.description`)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
