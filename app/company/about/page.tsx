"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Link2, Target, HeartHandshake, Trophy, Users2, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/sections/ContactForm";
import CompanyHero from "@/components/sections/CompanyHero";
import DotTriangle from "@/components/ui/DotTriangle";

export default function AboutPage() {
  const t = useTranslations("company.about");

  const timelineItems = [
    {
      title: t("timeline.item1.title"),
      description: t("timeline.item1.description"),
      image: "/images/photos/1521737604893-d14cc237f11d.jpg",
      alt: "Founder working at a desk in the early days of Infinilab",
      side: "left" as const,
      mono: true,
    },
    {
      title: t("timeline.item2.title"),
      description: t("timeline.item2.description"),
      image: "/images/photos/z7663257878856_e1788c1aa00263617f890ce9b58242a8.jpg",
      alt: "Infinilab team in a strategy meeting",
      side: "right" as const,
      mono: false,
    },
    {
      title: t("timeline.item3.title"),
      description: t("timeline.item3.description"),
      image: "/images/photos/1522071820081-009f0129c71c.jpg",
      alt: "Engineers collaborating at their workstations",
      side: "left" as const,
      mono: false,
    },
  ];

  const coreValues = [
    {
      icon: Target,
      title: t("coreValues.passionate.title"),
      description: t("coreValues.passionate.description"),
    },
    {
      icon: HeartHandshake,
      title: t("coreValues.respectful.title"),
      description: t("coreValues.respectful.description"),
    },
    {
      icon: Trophy,
      title: t("coreValues.ownership.title"),
      description: t("coreValues.ownership.description"),
    },
    {
      icon: Users2,
      title: t("coreValues.collaborative.title"),
      description: t("coreValues.collaborative.description"),
    },
    {
      icon: Sparkles,
      title: t("coreValues.excellence.title"),
      description: t("coreValues.excellence.description"),
    },
  ];

  return (
    <main className="bg-white text-slate-900">
      <Header />

      <CompanyHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        image="/images/photos/1521737604893-d14cc237f11d.jpg"
        imageAlt="Infinilab founders at work"
      />

      {/* Timeline */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 hidden w-px -translate-x-1/2 bg-slate-200 md:block" />

            <div className="flex flex-col gap-16 md:gap-24">
              {timelineItems.map((item) => (
                <div key={item.title} className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                  {/* node */}
                  <div className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:flex">
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0052CC] text-white shadow-lg shadow-[#0052CC]/30"
                    >
                      <Link2 size={15} />
                    </motion.span>
                  </div>

                  {item.side === "left" ? (
                    <>
                      <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="relative aspect-[4/3] overflow-hidden rounded-[24px] shadow-[0_20px_60px_-25px_rgba(15,23,42,0.3)]"
                      >
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 500px"
                          className={`object-cover ${item.mono ? "grayscale" : ""}`}
                        />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                      >
                        <h3 className="text-2xl sm:text-3xl font-bold text-[#0f172a] mb-4 leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-slate-600 leading-relaxed">{item.description}</p>
                      </motion.div>
                    </>
                  ) : (
                    <>
                      <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="order-2 md:order-1"
                      >
                        <h3 className="text-2xl sm:text-3xl font-bold text-[#0f172a] mb-4 leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-slate-600 leading-relaxed">{item.description}</p>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                        className="order-1 md:order-2 relative aspect-[4/3] overflow-hidden rounded-[24px] shadow-[0_20px_60px_-25px_rgba(15,23,42,0.3)]"
                      >
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 500px"
                          className="object-cover"
                        />
                      </motion.div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why us blurb */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-4xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400"
          >
            {t("whyUs.eyebrow")}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="text-lg text-slate-600 leading-relaxed mb-6"
          >
            {t("whyUs.text")}
          </motion.p>
          <Link
            href="/company/why-us"
            className="text-sm font-semibold text-[#0052CC] hover:underline"
          >
            {t("whyUs.learnMore")}
          </Link>
        </div>
      </section>

      {/* Core values dark banner */}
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
              {t("coreValues.badge")}
            </span>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
              <h2 className="max-w-xl text-3xl sm:text-4xl font-bold text-white leading-tight">
                {t("coreValues.heading")}
              </h2>
              <DotTriangle className="h-32 w-40 sm:h-40 sm:w-52 flex-shrink-0 self-center" />
            </div>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {coreValues.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF3FF] text-[#0052CC]">
                  <value.icon size={22} />
                </div>
                <h3 className="text-lg font-semibold text-[#0f172a] mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team built on experience */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(120deg,#E9EEFC_0%,#DCE6FB_45%,#C9D9F6_100%)] px-8 py-16 sm:px-14 text-center"
          >
            <div className="absolute inset-0 pointer-events-none opacity-60 [background-image:radial-gradient(#0052CC_1.5px,transparent_1.5px)] [background-size:26px_26px] [mask-image:radial-gradient(circle,black,transparent_70%)]" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a] mb-4">
                {t("teamBlurb.title")}
              </h2>
              <p className="max-w-2xl mx-auto text-slate-600 leading-relaxed mb-8">
                {t("teamBlurb.description")}
              </p>
              <Link
                href="/company/team"
                className="inline-flex items-center justify-center rounded-full bg-[#0052CC] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0041A1] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#0052CC]/25"
              >
                {t("teamBlurb.cta")}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Better together */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a] mb-5 leading-tight">
                {t("betterTogether.title")}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                {t("betterTogether.paragraph1")}
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                {t("betterTogether.paragraph2")}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#0052CC] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0041A1] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#0052CC]/25"
              >
                {t("betterTogether.cta")}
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
                alt="Infinilab team building event"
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
