"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Users, ShieldCheck, MonitorSmartphone, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/sections/ContactForm";
import CompanyHero from "@/components/sections/CompanyHero";
import DotTriangle from "@/components/ui/DotTriangle";
import LeadershipGrid from "@/components/sections/LeadershipGrid";

const pillarIcons = [
  { key: "people", icon: Users },
  { key: "purpose", icon: ShieldCheck },
  { key: "process", icon: MonitorSmartphone },
] as const;

export default function WhyUsPage() {
  const t = useTranslations("company.whyUs");

  return (
    <main className="bg-white text-slate-900">
      <Header />

      <CompanyHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        description={t("hero.description")}
        image="/images/photos/1600880292203-757bb62b4baf.jpg"
        imageAlt="Infinilab engineers collaborating in the office"
      />

      {/* Intro paragraph */}
      <section className="pt-16 pb-4 md:pt-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-lg leading-relaxed text-slate-600"
          >
            {t("intro")}
          </motion.p>
        </div>
      </section>

      {/* People / Purpose / Process pillars */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 border-y border-slate-200 py-16">
            {pillarIcons.map((pillar, i) => {
              const Icon = pillar.icon;
              const title = t(`pillars.${pillar.key}.title`);
              const description = t(`pillars.${pillar.key}.description`);

              return (
                <motion.div
                  key={pillar.key}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
                >
                  <motion.div
                    whileHover={{ y: -4, scale: 1.05 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="mb-6 inline-flex text-[#0052CC]"
                  >
                    <Icon size={44} strokeWidth={1.4} />
                  </motion.div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0f172a] mb-4 leading-snug">
                    {title}
                  </h3>
                  <p className="text-slate-500 text-[15px] leading-relaxed">
                    {description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How we do it */}
      <section className="py-16 md:py-24 bg-[#F8FBFF]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a] mb-5 leading-tight">
                {t("howWeDoIt.title")}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                {t("howWeDoIt.paragraph1")}
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                {t("howWeDoIt.paragraph2")}
              </p>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0052CC] hover:underline"
              >
                {t("howWeDoIt.cta")}
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_25px_70px_-25px_rgba(15,23,42,0.3)]"
            >
              <Image
                src="/images/photos/1519389950473-47ba0277781c.jpg"
                alt="Engineers pairing on a technical solution"
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our impact dark banner */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[32px] bg-[#0B1220] px-8 py-14 sm:px-14 sm:py-16"
          >
            <span className="mb-6 inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#93C5FD]">
              {t("impact.badge")}
            </span>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
              <div className="max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-8">
                  {t("impact.heading")}
                </h2>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-white/10 border border-white/20 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  {t("impact.cta")}
                </Link>
              </div>
              <DotTriangle className="h-32 w-40 sm:h-40 sm:w-52 flex-shrink-0 self-center" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Executive Management preview */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a] leading-tight">
              {t("management.title")}
            </h2>
            <Link
              href="/company/team"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0052CC] hover:underline"
            >
              {t("management.cta")}
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          <LeadershipGrid compact />
        </div>
      </section>

      <ContactForm />
      <Footer />
    </main>
  );
}
