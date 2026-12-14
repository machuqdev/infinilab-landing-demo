"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";

export default function HrmCtaSection() {
  const t = useTranslations("hrm.cta");

  return (
    <section className="py-24 bg-gradient-to-b from-[#0F172A] via-[#0B1220] to-[#060A14] text-white relative overflow-hidden border-t border-white/10">
      {/* Central glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-600/20 via-indigo-600/20 to-sky-500/20 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 to-white/5 p-8 sm:p-14 text-center backdrop-blur-xl shadow-2xl space-y-6"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-sky-400/30 bg-sky-500/10 text-sky-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            {t("badge")}
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {t("title")}
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {t("description")}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#0052CC] hover:bg-[#0041A1] text-white font-semibold text-sm transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
            >
              <span>{t("btnContact")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/solutions"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white font-medium text-sm transition-all backdrop-blur-sm"
            >
              <span>{t("btnPricing")}</span>
            </Link>
          </div>

          <div className="pt-6 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{t("guarantee")}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

