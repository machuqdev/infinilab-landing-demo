"use client";

import { useTranslations } from "next-intl";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HomeHeroSection from "@/components/sections/HomeHeroSection";
import HomeSolutionsSection from "@/components/sections/HomeSolutionsSection";
import HomeBenefitsSection from "@/components/sections/HomeBenefitsSection";
import HomePartnerSection from "@/components/sections/HomePartnerSection";
import HomeTestimonialSection from "@/components/sections/HomeTestimonialSection";
import ContactSection from "@/components/sections/ContactSection";
import HomeTrustedPartnersSection from "@/components/sections/HomeTrustedPartnersSection";
import { motion } from "framer-motion";
import { generateFAQSchema, generateServiceSchema } from "@/lib/schema";

const homeFaqSchema = generateFAQSchema([
  {
    question: "What core software engineering and AI services does Infinilab provide?",
    answer: "Infinilab provides custom AI development, Generative AI & Agentic workflows, enterprise blockchain engineering, high-performance web and mobile application development, IoT platforms, and game development.",
  },
  {
    question: "How does Infinilab deliver AI & Machine Learning solutions for enterprises?",
    answer: "Infinilab integrates advanced LLMs, RAG pipelines with vector databases, automated workflow agents, computer vision, and predictive analytics tailored to enterprise security and compliance standards.",
  },
  {
    question: "Where is Infinilab located and what markets does it serve?",
    answer: "Headquartered in Ho Chi Minh City, Vietnam, Infinilab serves global enterprises, scale-ups, and innovation leaders across North America, Europe, APAC, and Southeast Asia.",
  },
]);

const homeServiceSchema = generateServiceSchema({
  name: "AI & Enterprise Software Engineering Services",
  description: "End-to-end software development, Generative AI systems, and blockchain solutions.",
  serviceType: "Software Engineering & Technology Consulting",
  url: "/",
});

export default function Home() {
  const t = useTranslations("home.whatWeDo");

  return (
    <main className="bg-[var(--background)] text-[var(--foreground)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeServiceSchema) }}
      />
      <Header />
      <HomeHeroSection />

      <section className="py-6 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative rounded-[32px] bg-[#0B1220] overflow-hidden shadow-[0_20px_80px_-20px_rgba(11,18,32,0.5)]"
          >
            {/* Background glowing elements */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[400px] h-[400px] rounded-full bg-[#0052CC] blur-[120px] opacity-40 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[300px] h-[300px] rounded-full bg-sky-400 blur-[100px] opacity-20 pointer-events-none"></div>

            <div className="relative z-10 p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10">
              <div className="flex-1 space-y-4 sm:space-y-6">
                <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#93C5FD] shadow-sm backdrop-blur-sm">
                  {t("eyebrow")}
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.2]">
                  {t("titleLine1")}
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">{t("titleLine2")}</span>
                </h2>
              </div>
              <div className="flex-1 lg:pl-10 lg:border-l border-white/10 mt-2 lg:mt-0">
                <p className="text-[16px] sm:text-[17px] text-slate-300 leading-[1.8]">
                  {t("description")}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <HomeBenefitsSection />
      <HomeSolutionsSection />
      <HomePartnerSection />
      <HomeTrustedPartnersSection />
      <HomeTestimonialSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
