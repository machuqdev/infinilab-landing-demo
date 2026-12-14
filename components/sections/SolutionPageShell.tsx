"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SolutionHero from "@/components/sections/SolutionHero";
import ContactForm from "@/components/sections/ContactForm";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { STOCK_PHOTOS, unsplashUrl } from "@/lib/images";
import { CheckCircle2, ArrowUpRight } from "lucide-react";

interface BenefitItem {
  title: string;
  description: string;
}

interface FeatureItem {
  title: string;
  description: string;
}

interface ChecklistItem {
  title: string;
  description: string;
}

interface ProjectItem {
  number: string;
  label: string;
  name: string;
  description: string;
  image?: string;
}

interface SolutionPageShellProps {
  title: string;
  subtitle?: string;
  description?: string;
  benefitsTitle?: string;
  benefitsDescription?: string;
  benefitsItems?: BenefitItem[];
  checklistItems?: ChecklistItem[];
  midSectionTitle?: string;
  midSectionDescription?: string;
  featuresTitle?: string;
  featuresDescription?: string;
  featuresItems?: FeatureItem[];
  images?: string[];
  projectsSectionTitle?: string;
  projects?: ProjectItem[];
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const projectThemes = [
  { bg: "bg-[#E4E9FB]", text: "text-[#0f172a]", sub: "text-[#3B4B9E]" },
  { bg: "bg-[#FBEEDD]", text: "text-[#0f172a]", sub: "text-[#9A6A2E]" },
  { bg: "bg-[#101114]", text: "text-white", sub: "text-white/50" },
];

function ProjectGraphic({ image, theme }: { image?: string; theme: number }) {
  if (image) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-2xl">
        <img src={image} alt="" className="h-full w-full object-cover" />
      </div>
    );
  }

  const variants = [
    <svg key="0" viewBox="0 0 300 200" className="h-full w-full">
      <rect x="70" y="40" width="160" height="110" rx="10" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="2" />
      {[[40, 60], [260, 50], [40, 150], [260, 150]].map(([cx, cy], i) => (
        <rect key={i} x={cx - 12} y={cy - 12} width="24" height="24" rx="6" fill="currentColor" fillOpacity="0.7" transform={`rotate(45 ${cx} ${cy})`} />
      ))}
      <line x1="52" y1="60" x2="150" y2="80" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
      <line x1="248" y1="55" x2="150" y2="100" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
      <line x1="52" y1="150" x2="150" y2="120" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
      <line x1="248" y1="150" x2="150" y2="120" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
    </svg>,
    <svg key="1" viewBox="0 0 300 200" className="h-full w-full">
      <circle cx="150" cy="90" r="46" fill="currentColor" fillOpacity="0.15" />
      <rect x="118" y="60" width="64" height="52" rx="16" fill="currentColor" fillOpacity="0.85" />
      <circle cx="136" cy="84" r="5" fill="white" />
      <circle cx="164" cy="84" r="5" fill="white" />
      <path d="M136 100 Q150 110 164 100" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="60" y="140" width="50" height="34" rx="6" fill="currentColor" fillOpacity="0.25" />
      <rect x="190" y="140" width="50" height="34" rx="6" fill="currentColor" fillOpacity="0.25" />
    </svg>,
    <svg key="2" viewBox="0 0 300 200" className="h-full w-full">
      {[20, 40, 65, 90, 60, 30, 50, 80, 55, 35, 45, 70].map((h, i) => (
        <rect
          key={i}
          x={30 + i * 20}
          y={100 - h / 2}
          width="8"
          height={h}
          rx="4"
          fill="currentColor"
          fillOpacity={0.9 - i * 0.04}
        />
      ))}
    </svg>,
  ];

  return (
    <div className={`flex h-full w-full items-center justify-center ${theme === 2 ? "text-white/70" : "text-current/60"}`}>
      {variants[theme % variants.length]}
    </div>
  );
}

export default function SolutionPageShell({
  title,
  subtitle,
  description,
  benefitsTitle,
  benefitsDescription,
  benefitsItems,
  checklistItems,
  midSectionTitle,
  midSectionDescription,
  featuresTitle,
  featuresDescription,
  featuresItems,
  images = [
    unsplashUrl(STOCK_PHOTOS.serverRoomWoman, 800),
    unsplashUrl(STOCK_PHOTOS.teamCollaboration, 800),
  ],
  projectsSectionTitle,
  projects,
}: SolutionPageShellProps) {
  const t = useTranslations("solutions.shell");
  const tGeneric = useTranslations("solutions.pages.generic");

  const resolvedSubtitle = subtitle || t("defaultSubtitle");
  const resolvedDescription = description || t("defaultDescription");
  const resolvedBenefitsTitle = benefitsTitle || tGeneric("benefitsTitle", { name: title });
  const resolvedBenefitsDescription = benefitsDescription || tGeneric("benefitsDescription");
  const resolvedBenefitsItems = benefitsItems || [
    {
      title: tGeneric("benefits.rapid.title"),
      description: tGeneric("benefits.rapid.description"),
    },
    {
      title: tGeneric("benefits.scalable.title"),
      description: tGeneric("benefits.scalable.description"),
    },
    {
      title: tGeneric("benefits.security.title"),
      description: tGeneric("benefits.security.description"),
    },
    {
      title: tGeneric("benefits.support.title"),
      description: tGeneric("benefits.support.description"),
    },
  ];
  const resolvedFeaturesTitle = featuresTitle || tGeneric("featuresTitle");
  const resolvedFeaturesDescription = featuresDescription || tGeneric("featuresDescription");
  const resolvedFeaturesItems = featuresItems || [
    {
      title: tGeneric("features.stack.title"),
      description: tGeneric("features.stack.description"),
    },
    {
      title: tGeneric("features.cloud.title"),
      description: tGeneric("features.cloud.description"),
    },
    {
      title: tGeneric("features.cicd.title"),
      description: tGeneric("features.cicd.description"),
    },
    {
      title: tGeneric("features.monitoring.title"),
      description: tGeneric("features.monitoring.description"),
    },
  ];

  return (
    <main className="bg-white text-slate-900 font-sans">
      <Header />

      <SolutionHero
        title={title}
        subtitle={resolvedSubtitle}
        description={resolvedDescription}
      />

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="space-y-10"
            >
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 mb-6 leading-tight">
                  {resolvedBenefitsTitle}
                </h2>
                <p className="text-slate-600 leading-relaxed text-base">
                  {resolvedBenefitsDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {resolvedBenefitsItems.map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-[#0052CC] flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base mb-1.5">{item.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-auto lg:h-[520px]"
            >
              {images[0] && (
                <div className="absolute top-0 right-0 w-[80%] h-[65%] rounded-lg overflow-hidden shadow-xl">
                  <img src={images[0]} alt="Services 1" className="w-full h-full object-cover" />
                </div>
              )}
              {images[1] && (
                <div className="absolute bottom-0 left-0 w-[70%] h-[55%] rounded-lg overflow-hidden shadow-xl border-4 border-white">
                  <img src={images[1]} alt="Services 2" className="w-full h-full object-cover" />
                </div>
              )}
            </motion.div>
          </div>

          {checklistItems && checklistItems.length > 0 && (
            <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10 border-t border-slate-100 pt-16">
              {checklistItems.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
                  className="flex gap-4"
                >
                  <CheckCircle2 size={22} className="mt-0.5 flex-shrink-0 text-[#0052CC]" />
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {(midSectionTitle || midSectionDescription) && (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 border-t border-slate-100 pt-16"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">{midSectionTitle}</h3>
              <p className="text-slate-600 text-base leading-relaxed">{midSectionDescription}</p>
            </motion.div>
          )}
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[#F8FBFF]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative lg:pr-12"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 top-0 hidden h-40 w-40 opacity-70 [background-image:radial-gradient(#0052CC_1.5px,transparent_1.5px)] [background-size:14px_14px] [mask-image:radial-gradient(circle,black,transparent_75%)] lg:block"
              />
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                {resolvedFeaturesTitle}
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                {resolvedFeaturesDescription}
              </p>
            </motion.div>

            <div className="relative">
              <div className="space-y-0">
                {resolvedFeaturesItems.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: idx * 0.12, ease: "easeOut" }}
                    className="relative pl-10 pb-10"
                  >
                    {idx !== resolvedFeaturesItems.length - 1 && (
                      <div className="absolute left-[9px] top-6 bottom-0 w-px bg-slate-200" />
                    )}
                    <div className="absolute left-0 top-1 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#0052CC]">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {projects && projects.length > 0 && (
        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mb-12 text-center"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400 mb-3">
                {t("selectedProjects")}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                {projectsSectionTitle}
              </h2>
            </motion.div>

            <div className="flex flex-col gap-6">
              {projects.map((project, idx) => {
                const theme = projectThemes[idx % projectThemes.length];
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: idx * 0.08, ease: "easeOut" }}
                    className={`group relative overflow-hidden rounded-[28px] ${theme.bg} p-6 sm:p-8`}
                  >
                    <div className="flex items-start justify-between">
                      <span className={`text-xs font-semibold ${theme.sub}`}>
                        {project.number}.
                      </span>
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.15em] ${theme.sub}`}>
                        {project.label}
                        <ArrowUpRight
                          size={14}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-[1fr_1.1fr] items-center gap-6">
                      <div>
                        <h3 className={`text-2xl font-bold ${theme.text} mb-2`}>
                          {project.name}
                        </h3>
                        <p className={`text-sm leading-relaxed ${theme.sub}`}>
                          {project.description}
                        </p>
                      </div>
                      <div className={theme.text}>
                        <div className="h-40 sm:h-48">
                          <ProjectGraphic image={project.image} theme={idx % projectThemes.length} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-10 text-center">
              <Link href="/case-studies" className="inline-flex items-center gap-2 text-[#0052CC] font-semibold text-sm hover:underline">
                {t("viewAllCaseStudies")}
              </Link>
            </div>
          </div>
        </section>
      )}

      <ContactForm />
      <Footer />
    </main>
  );
}
