"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSolutions } from "@/lib/solutions-data";
import { motion } from "framer-motion";

interface HomeSolutionsSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  showHeading?: boolean;
}

export default function HomeSolutionsSection({
  eyebrow,
  title,
  description,
  showHeading = true,
}: HomeSolutionsSectionProps) {
  const t = useTranslations();
  const solutions = useSolutions();

  const resolvedEyebrow = eyebrow ?? t("home.solutions.eyebrow");
  const resolvedTitle = title ?? t("home.solutions.title");
  const resolvedDescription = description ?? t("home.solutions.description");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#DCE7FB] via-[#C7D9F5] to-[#AFC6ED] py-20">
      {/* Decorative dot pattern, bottom-right, like the reference mockup */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 opacity-60 [background-image:radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:18px_18px] [mask-image:radial-gradient(circle_at_bottom_right,black,transparent_70%)]"
      />

      <div className="max-container relative">
        {showHeading && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mb-12 max-w-2xl"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#0052CC] mb-4">
              {resolvedEyebrow}
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f172a]">
              {resolvedTitle}
            </h2>
            <p className="text-slate-700 mt-4 text-base sm:text-lg">
              {resolvedDescription}
            </p>
          </motion.div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <motion.div
                key={solution.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  href={solution.href}
                  className="group block h-full overflow-hidden rounded-[32px] border border-white/60 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-[#0052CC] hover:shadow-[0_24px_80px_-40px_rgba(0,82,204,0.45)]"
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-[#EEF3FF] text-[#0052CC] mb-6">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3 group-hover:text-[#0052CC]">
                    {solution.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 mb-6">
                    {solution.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#0052CC] mt-auto">
                    <span>{t("common.cta.learnMore")}</span>
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
