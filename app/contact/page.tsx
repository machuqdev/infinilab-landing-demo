"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/sections/ContactForm";
import { useTranslations } from "next-intl";

export default function ContactPage() {
  const t = useTranslations("contact.hero");

  return (
    <main className="bg-[var(--background)] text-[var(--foreground)]">
      <Header />

      <section className="relative overflow-hidden bg-[#0f172a]">
        <div className="absolute inset-x-0 top-0 h-60 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_45%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="max-w-3xl text-center mx-auto">
            <span className="text-sm uppercase tracking-[0.35em] text-[#7DD3FC]">
              {t("eyebrow")}
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-semibold text-white">
              {t("title")}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-300">
              {t("description")}
            </p>
          </div>
        </div>
      </section>

      <ContactForm />
      <Footer />
    </main>
  );
}
