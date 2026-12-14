"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  ShieldCheck,
  Activity,
  Sparkles,
  Star,
  Users,
} from "lucide-react";

const statMeta = [
  { key: "years", icon: ShieldCheck },
  { key: "retention", icon: Activity },
  { key: "projects", icon: Sparkles },
  { key: "rating", icon: Users },
];

export default function HomeHeroSection() {
  const t = useTranslations("home.hero");
  const tCommon = useTranslations("common");

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_40%)] pointer-events-none" />
      <div className="max-container relative py-8 sm:py-10 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-10">
          <div className="space-y-5">


            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-bold tracking-tight text-[#0f172a] leading-[1.12]">
              {t("title")}
            </h1>

            <p className="max-w-xl text-sm sm:text-base text-slate-600 leading-relaxed">
              {t("description")}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link
                href="/contact"
                className="btn-primary inline-flex items-center justify-center gap-2"
              >
                {t("ctaPrimary")}
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/solutions"
                className="btn-secondary inline-flex items-center justify-center gap-2"
              >
                {t("ctaSecondary")}
              </Link>
            </div>


            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-1 text-[#F59E0B]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <span className="text-xs text-slate-500">
                {tCommon("social.reviewedOn")}{" "}
                <span className="font-semibold text-slate-700">{tCommon("social.clutch")}</span> ·{" "}
                {tCommon("social.reviewsCount")}
              </span>
            </div>
          </div>


          <div className="relative">
            <div className="absolute -inset-5 rounded-[48px] bg-gradient-to-br from-[#3B82F6]/25 via-[#8B5CF6]/15 to-transparent blur-2xl" />

            <div className="relative rounded-[32px] bg-white p-2.5 shadow-[0_50px_100px_-35px_rgba(15,23,42,0.35)] ring-1 ring-slate-200/70">
              <div className="relative overflow-hidden rounded-[24px] bg-slate-950">
                <img
                  src="/images/photos/team-2048x1466.jpg"
                  alt="Infinilab team"
                  className="aspect-[16/11] w-full object-cover"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/25 to-transparent" />
              </div>
            </div>


            <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_25px_50px_-25px_rgba(15,23,42,0.45)] ring-1 ring-slate-200/70 sm:flex">
              <div className="flex -space-x-2">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="h-7 w-7 rounded-full border-2 border-white bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6]"
                  />
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-950">{t("floatingBadgeTitle")}</p>
                <p className="text-xs text-slate-500">{t("floatingBadgeSubtitle")}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
          {statMeta.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.key}
                className="rounded-[24px] border border-slate-200/80 bg-[#F8FBFF] p-5 shadow-sm"
              >
                <div className="mb-2 flex items-center gap-2.5 text-[#0052CC]">
                  <Icon size={18} />
                  <h3 className="text-base font-semibold text-slate-950">
                    {t(`stats.${item.key}.label`)}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  {t(`stats.${item.key}.description`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
