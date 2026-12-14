"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SolutionHero from "@/components/sections/SolutionHero";
import HomeSolutionsSection from "@/components/sections/HomeSolutionsSection";
import ContactForm from "@/components/sections/ContactForm";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { STOCK_PHOTOS, unsplashUrl } from "@/lib/images";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const whyKeys = ["item1", "item2", "item3"] as const;

export default function SolutionsPage() {
  const t = useTranslations("solutions.overview");

  return (
    <main className="bg-white text-slate-900 font-sans">
      <Header />

      <SolutionHero
        title={t("hero.title")}
        subtitle={t("hero.subtitle")}
        subtitleHref="/solutions"
        description={t("hero.description")}
        ctaText={t("hero.ctaText")}
      />

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-slate-600 text-lg leading-relaxed"
          >
            {t("intro.text")}{" "}
            <strong className="text-slate-900">{t("intro.highlight")}</strong>{" "}
            {t("intro.tail")}
          </motion.p>
        </div>
      </section>

      <section className="pb-16 md:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-3xl md:text-4xl font-bold text-slate-950 leading-tight"
          >
            {t("why.title")}
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            <p className="text-slate-600 leading-relaxed text-base mb-8">
              {t("why.description")}
            </p>
            <ul className="space-y-5">
              {whyKeys.map((key) => (
                <li key={key} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#0052CC]" />
                  <p className="text-slate-600 leading-relaxed text-base">
                    <strong className="text-slate-900">
                      {t(`why.${key}.label`)}
                    </strong>{" "}
                    {t(`why.${key}.description`)}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <HomeSolutionsSection showHeading={false} />

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-950 mb-6 leading-tight">
              {t("edge.title")}
            </h2>
            <p className="text-slate-600 leading-relaxed text-base mb-8">
              {t("edge.description")}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-[#0052CC] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0041a1]"
            >
              {t("edge.cta")}
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="overflow-hidden rounded-2xl"
          >
            <img
              src={unsplashUrl(STOCK_PHOTOS.developerCloseUp, 1200)}
              alt="Engineering team at work"
              loading="lazy"
              className="w-full h-[340px] object-cover"
            />
          </motion.div>
        </div>
      </section>

      <ContactForm source="solutions-overview" />
      <Footer />
    </main>
  );
}
