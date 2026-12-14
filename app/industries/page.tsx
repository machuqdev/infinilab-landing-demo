"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SolutionHero from "@/components/sections/SolutionHero";
import ContactForm from "@/components/sections/ContactForm";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { STOCK_PHOTOS, unsplashUrl } from "@/lib/images";
import {
  Factory,
  Truck,
  HeartPulse,
  Landmark,
  Users,
  HandHeart,
  Video,
  Heart,
  Wallet,
  ArrowUpRight,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const industryList = [
  { key: "manufacturing", icon: Factory, href: "/solutions" },
  { key: "transportation", icon: Truck, href: "/industries/transportation" },
  { key: "healthcare", icon: HeartPulse, href: "/solutions" },
  { key: "banking", icon: Landmark, href: "/industries/banking-finance" },
  { key: "consulting", icon: Users, href: "/solutions" },
  { key: "nonProfit", icon: HandHeart, href: "/solutions" },
  { key: "telemedicine", icon: Video, href: "/solutions" },
  { key: "dating", icon: Heart, href: "/solutions" },
  { key: "fintech", icon: Wallet, href: "/solutions" },
] as const;

export default function IndustriesPage() {
  const t = useTranslations("industries.overview");

  return (
    <main className="bg-white text-slate-900 font-sans">
      <Header />

      <SolutionHero
        title={t("hero.title")}
        subtitle={t("hero.eyebrow")}
        subtitleHref="/industries"
        description={t("hero.description")}
        ctaText={t("hero.ctaText")}
      />

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="overflow-hidden rounded-2xl mb-16"
          >
            <img
              src={unsplashUrl(STOCK_PHOTOS.teamAroundLaptop, 1600)}
              alt="Cross-industry engineering team"
              loading="lazy"
              className="w-full h-[280px] md:h-[360px] object-cover"
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-950 mb-6 leading-tight">
                {t("intro.title")}
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                {t("intro.paragraph1")}
              </p>
            </motion.div>
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="text-slate-600 leading-relaxed text-base lg:pt-16"
            >
              {t("intro.paragraph2")}
            </motion.p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-[#DCE7FB] via-[#C7D9F5] to-[#AFC6ED] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {industryList.map((industry, index) => {
              const Icon = industry.icon;
              const title = t(`items.${industry.key}.title`);
              const description = t(`items.${industry.key}.description`);

              return (
                <motion.div
                  key={industry.key}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: "easeOut" }}
                >
                  <Link
                    href={industry.href}
                    className="group flex h-full flex-col rounded-2xl border border-white/60 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#0052CC] hover:shadow-[0_24px_80px_-40px_rgba(0,82,204,0.45)]"
                  >
                    <Icon size={22} className="mb-4 text-[#0052CC]" />
                    <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-[#0052CC]">
                      {title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed flex-1">
                      {description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0052CC]">
                      {t("learnMore")}
                      <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}

            {/* Closing CTA card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative overflow-hidden rounded-2xl bg-[#0052CC] p-6 flex flex-col justify-center sm:col-span-2 lg:col-span-1"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-24 w-24 opacity-40 [background-image:radial-gradient(white_1.5px,transparent_1.5px)] [background-size:10px_10px]"
              />
              <h3 className="relative text-lg font-bold text-white mb-2">
                {t("ctaCard.title")}
              </h3>
              <p className="relative text-sm text-white/80 leading-relaxed">
                {t("ctaCard.text")}{" "}
                <Link href="/contact" className="underline font-semibold">
                  {t("ctaCard.link")}
                </Link>{" "}
                {t("ctaCard.tail")}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-950 mb-5 leading-tight">
              {t("whyDomain.title")}
            </h2>
            <p className="text-slate-600 leading-relaxed text-base">
              {t("whyDomain.description")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {(["item1", "item2", "item3"] as const).map((itemKey, index) => (
              <motion.div
                key={itemKey}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              >
                <h3 className="text-base font-bold text-slate-900 mb-3">
                  {t(`whyDomain.${itemKey}.title`)}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t(`whyDomain.${itemKey}.description`)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ContactForm source="industries-overview" />
      <Footer />
    </main>
  );
}
