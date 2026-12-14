"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const benefitMeta = [
  { key: "costEfficiency", iconSrc: "/images/icons/cost-effectiveness.svg" },
  { key: "speedToMarket", iconSrc: "/images/icons/innovative.svg" },
  { key: "quality", iconSrc: "/images/icons/industry.svg" },
  { key: "scalability", iconSrc: "/images/icons/scalability.svg" },
];

export default function HomeBenefitsSection() {
  const t = useTranslations("home.benefits.items");

  return (
    <section className="bg-white py-20">
      <div className="max-container">
        <div className="grid gap-8 lg:grid-cols-4">
          {benefitMeta.map((benefit, index) => {
            const title = t(`${benefit.key}.title`);
            return (
              <motion.div
                key={benefit.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-[24px] border border-slate-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-6 h-20 w-20">
                  <img
                    src={benefit.iconSrc}
                    alt={title}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-950">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {t(`${benefit.key}.description`)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
