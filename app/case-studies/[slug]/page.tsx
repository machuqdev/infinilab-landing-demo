"use client";

import { use } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/sections/ContactForm";
import { useTranslations } from "next-intl";

const caseStudyTechnologies: Record<string, string[]> = {
  "ai-crm-platform": ["React", "Node.js", "Python", "TensorFlow", "PostgreSQL", "AWS"],
  "web3-marketplace": ["Ethereum", "Solidity", "React", "Web3.js", "IPFS", "AWS"],
  "mobile-banking": ["React Native", "Node.js", "PostgreSQL", "Firebase", "AWS"],
  "iot-factory": ["MQTT", "Python", "AWS IoT", "Kubernetes", "React", "Time Series DB"],
};

export default function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string };
}) {
  const t = useTranslations("caseStudies.detail");
  const resolvedParams = params instanceof Promise ? use(params) : params;
  const slug = resolvedParams.slug || "ai-crm-platform";
  const validSlug = (slug in caseStudyTechnologies) ? slug : "ai-crm-platform";

  const title = t(`studies.${validSlug}.title`);
  const company = t(`studies.${validSlug}.company`);
  const challenge = t(`studies.${validSlug}.challenge`);
  const solution = t(`studies.${validSlug}.solution`);
  const results = t(`studies.${validSlug}.results`);
  const technologies = caseStudyTechnologies[validSlug];

  return (
    <main className="min-h-screen bg-[#0f0f0f]">
      <Header />
      <section className="pt-40 pb-20 px-6 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#38bdf8] text-xs uppercase tracking-[0.25em] mb-4 font-semibold">
            {t("badge")}
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            {title}
          </h1>
          <p className="text-xl text-slate-400 mb-8">{company}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">
                {t("challengeHeading")}
              </h2>
              <p className="text-slate-400 leading-relaxed">{challenge}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">
                {t("solutionHeading")}
              </h2>
              <p className="text-slate-400 leading-relaxed">{solution}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">
                {t("resultsHeading")}
              </h2>
              <p className="text-slate-400 leading-relaxed">{results}</p>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-slate-800">
            <h2 className="text-2xl font-bold text-white mb-6">
              {t("techHeading")}
            </h2>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech: string, i: number) => (
                <div
                  key={i}
                  className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-white text-sm"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactForm />
      <Footer />
    </main>
  );
}
