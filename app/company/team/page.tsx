"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/sections/ContactForm";
import CompanyHero from "@/components/sections/CompanyHero";
import LeadershipGrid from "@/components/sections/LeadershipGrid";
import TeamMembersGrid from "@/components/sections/TeamMembersGrid";

export default function TeamPage() {
  const t = useTranslations("company.team");

  return (
    <main className="bg-white text-slate-900">
      <Header />

      <CompanyHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        description={t("hero.description")}
        image="/images/photos/team-2048x1466.jpg"
        imageAlt="Infinilab team building day at the beach"
      />

      <section className="py-16 md:py-20">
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

      <section className="pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-3xl sm:text-4xl font-bold text-[#0f172a] mb-10 leading-tight"
          >
            {t("leadershipHeading")}
          </motion.h2>

          <LeadershipGrid />
        </div>
      </section>

      <section className="relative overflow-hidden py-20 md:py-28 bg-[#F8FBFF]">
        <motion.div
          className="pointer-events-none absolute -top-10 right-10 h-24 w-24 opacity-60 hidden lg:block [background-image:radial-gradient(#0052CC_1.5px,transparent_1.5px)] [background-size:12px_12px] [mask-image:radial-gradient(circle,black,transparent_75%)]"
          animate={{ y: [0, 16, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute top-40 right-0 h-40 w-40 opacity-40 hidden lg:block [background-image:radial-gradient(#0052CC_1.5px,transparent_1.5px)] [background-size:16px_16px] [mask-image:radial-gradient(circle,black,transparent_75%)]"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-4 mb-10">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <Link
                href="/contact"
                className="inline-flex w-fit items-center rounded-full bg-[#0052CC] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:bg-[#0041A1] transition-colors"
              >
                {t("hiringBadge")}
              </Link>
            </motion.div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a] leading-tight">
              {t("membersHeading")}
            </h2>
            <p className="text-sm text-slate-500">{t("location")}</p>
          </div>

          <TeamMembersGrid />
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a] mb-5 leading-tight">
                {t("expertise.title")}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8 max-w-lg">
                {t("expertise.description")}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#0052CC] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0041A1] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#0052CC]/25"
              >
                {t("expertise.cta")}
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_25px_70px_-25px_rgba(15,23,42,0.35)]"
            >
              <Image
                src="/images/photos/1522071820081-009f0129c71c.jpg"
                alt="Team collaborating with laptops"
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <ContactForm />
      <Footer />
    </main>
  );
}
