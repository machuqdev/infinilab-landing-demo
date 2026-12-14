"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SolutionHero from "@/components/sections/SolutionHero";
import ContactForm from "@/components/sections/ContactForm";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { STOCK_PHOTOS, unsplashUrl } from "@/lib/images";

interface ChecklistEntry {
  label: string;
}

interface IndustryPageShellProps {
  industryName: string;
  heroDescription?: string;
  bannerImage?: string;
  focusEyebrow?: string;
  focusParagraph?: string;
  partnerSectionTitle?: string;
  partnerParagraphs?: string[];
  partnerImage?: string;
  midSectionTitle?: string;
  midSectionParagraphLeft?: string;
  midSectionParagraphRight?: string;
  checklistTitle?: string;
  checklistItems?: (ChecklistEntry | string)[];
  ctaTitle?: string;
  ctaDescription?: string;
  ctaImage?: string;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function IndustryPageShell({
  industryName,
  heroDescription,
  bannerImage = unsplashUrl(STOCK_PHOTOS.paymentHandoff, 1600),
  focusEyebrow,
  focusParagraph,
  partnerSectionTitle,
  partnerParagraphs,
  partnerImage = unsplashUrl(STOCK_PHOTOS.teamCollaboration, 1200),
  midSectionTitle,
  midSectionParagraphLeft,
  midSectionParagraphRight,
  checklistTitle,
  checklistItems,
  ctaTitle,
  ctaDescription,
  ctaImage = unsplashUrl(STOCK_PHOTOS.serverRoomWoman, 1200),
}: IndustryPageShellProps) {
  const t = useTranslations("industries.shell");

  const resolvedHeroDescription = heroDescription || t("heroDescription");
  const resolvedFocusEyebrow = focusEyebrow || t("focusEyebrow");
  const resolvedFocusParagraph = focusParagraph || t("focusParagraph");
  const resolvedPartnerTitle = partnerSectionTitle || t("partnerSectionTitle");
  const resolvedPartnerParagraphs = partnerParagraphs || [
    t("partnerParagraph1"),
    t("partnerParagraph2"),
  ];
  const resolvedMidTitle = midSectionTitle || t("midSectionTitle");
  const resolvedMidLeft = midSectionParagraphLeft || t("midSectionParagraphLeft");
  const resolvedMidRight = midSectionParagraphRight || t("midSectionParagraphRight");
  const resolvedChecklistTitle = checklistTitle || t("checklistTitle");
  const resolvedChecklist: ChecklistEntry[] = checklistItems
    ? checklistItems.map((item) => (typeof item === "string" ? { label: item } : item))
    : [
        { label: t("checklist.item1") },
        { label: t("checklist.item2") },
        { label: t("checklist.item3") },
        { label: t("checklist.item4") },
        { label: t("checklist.item5") },
        { label: t("checklist.item6") },
        { label: t("checklist.item7") },
        { label: t("checklist.item8") },
      ];
  const resolvedCtaTitle = ctaTitle || t("ctaTitle");
  const resolvedCtaDescription = ctaDescription || t("ctaDescription");

  return (
    <main className="bg-white text-slate-900 font-sans">
      <Header />

      <SolutionHero
        title={industryName}
        subtitle={t("eyebrow")}
        subtitleHref="/industries"
        description={resolvedHeroDescription}
        ctaText={t("ctaText")}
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
              src={bannerImage}
              alt={industryName}
              loading="lazy"
              className="w-full h-[280px] md:h-[360px] object-cover"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <span className="inline-flex mb-4 rounded-md bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              {resolvedFocusEyebrow}
            </span>
            <p className="text-slate-600 leading-relaxed text-base">
              {resolvedFocusParagraph}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="overflow-hidden rounded-2xl"
          >
            <img
              src={partnerImage}
              alt={resolvedPartnerTitle}
              loading="lazy"
              className="w-full h-[320px] object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-950 mb-6 leading-tight">
              {resolvedPartnerTitle}
            </h2>
            {resolvedPartnerParagraphs.map((paragraph, index) => (
              <p key={index} className="text-slate-600 leading-relaxed text-base mb-4 last:mb-0">
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#F8FBFF]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-3xl md:text-4xl font-bold text-slate-950 mb-10 leading-tight max-w-xl"
          >
            {resolvedMidTitle}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-slate-600 leading-relaxed text-base"
            >
              {resolvedMidLeft}
            </motion.p>
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="text-slate-600 leading-relaxed text-base"
            >
              {resolvedMidRight}
            </motion.p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-3xl md:text-4xl font-bold text-slate-950 mb-10 leading-tight max-w-xl"
          >
            {resolvedChecklistTitle}
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-5 max-w-3xl relative z-10">
            {resolvedChecklist.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
                className="flex items-center gap-3"
              >
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#0052CC]">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </span>
                <span className="text-slate-700 text-sm">{item.label}</span>
              </motion.div>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 hidden h-48 w-48 opacity-60 [background-image:radial-gradient(#0052CC_1.5px,transparent_1.5px)] [background-size:16px_16px] [mask-image:radial-gradient(circle_at_bottom_right,black,transparent_75%)] lg:block"
          />
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-950 mb-5 leading-tight">
              {resolvedCtaTitle}
            </h2>
            <p className="text-slate-600 leading-relaxed text-base mb-8">
              {resolvedCtaDescription}
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-[#0052CC] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0041a1]"
            >
              {t("ctaText")}
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="overflow-hidden rounded-2xl"
          >
            <img
              src={ctaImage}
              alt={resolvedCtaTitle}
              loading="lazy"
              className="w-full h-[320px] object-cover"
            />
          </motion.div>
        </div>
      </section>

      <ContactForm source={`industry-${industryName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} />
      <Footer />
    </main>
  );
}
