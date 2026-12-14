"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export interface SolutionHeroProps {
  title: string;
  subtitle?: string;
  subtitleHref?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
}

export default function SolutionHero({
  title,
  subtitle,
  subtitleHref = "/solutions",
  description,
  ctaText,
  ctaHref = "/contact",
}: SolutionHeroProps) {
  const t = useTranslations("solutions.shell");

  const resolvedSubtitle = subtitle || t("defaultSubtitle");
  const resolvedDescription = description || t("defaultDescription");
  const resolvedCtaText = ctaText || t("ctaConsultation");

  return (
    <section
      className="relative overflow-hidden pt-10 pb-10 md:pt-16 md:pb-12"
      style={{
        background:
          "linear-gradient(135deg, #0B1250 0%, #081040 45%, #050A2E 75%, #03051D 100%)",
      }}
    >
      {/* Dot matrix pattern on the right side */}
      <div className="absolute inset-y-0 right-0 w-[55%] pointer-events-none overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            d="M300 -50 Q500 150 700 100"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="80"
            fill="none"
          />
          <path
            d="M250 0 Q450 200 650 150"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="60"
            fill="none"
          />
          <path
            d="M350 -30 Q550 170 750 120"
            stroke="rgba(255,255,255,0.03)"
            strokeWidth="40"
            fill="none"
          />
          {Array.from({ length: 18 }).map((_, row) =>
            Array.from({ length: 14 }).map((_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={col * 38 + 30}
                cy={row * 26 + 10}
                r="2"
                fill="rgba(255,255,255,0.2)"
              />
            ))
          )}
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <Link
            href={subtitleHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 mb-4 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white"
          >
            {resolvedSubtitle}
          </Link>
          <h1 className="text-4xl md:text-5xl lg:text-[52px] font-extrabold text-white mb-4 leading-[1.1]">
            {title}
          </h1>
          <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-xl">
            {resolvedDescription}
          </p>

          <Link
            href={ctaHref}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 backdrop-blur-sm px-7 py-3 text-sm font-medium text-white transition-all hover:bg-white/20"
          >
            {resolvedCtaText}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
