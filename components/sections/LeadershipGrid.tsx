"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";

const leadershipKeys = ["hien", "huy", "howard", "liam"] as const;
const leadershipImages: Record<(typeof leadershipKeys)[number], string> = {
  hien: "/images/team/hien.png",
  huy: "/images/team/huy.png",
  howard: "/images/team/howard.png",
  liam: "/images/team/liam.png",
};

export default function LeadershipGrid({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("company.leadership");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7 items-start">
      {leadershipKeys.map((key, i) => {
        const isOpen = openIndex === i;
        const name = t(`members.${key}.name`);
        const role = t(`members.${key}.role`);
        const bio = t(`members.${key}.bio`);
        const image = leadershipImages[key];

        return (
          <motion.div
            key={key}
            layout
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: i * 0.1, ease: "easeOut" }}
            className="group overflow-hidden rounded-[24px] bg-white shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_25px_50px_-20px_rgba(0,82,204,0.25)]"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <Image
                src={image}
                alt={name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            <div className="px-4 py-4">
              <h3 className="text-[15px] sm:text-base font-semibold text-[#0f172a]">
                {name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-3">{role}</p>

              {!compact && (
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0052CC] transition"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EEF3FF] transition-transform duration-300">
                    <motion.span
                      animate={{ rotate: isOpen ? 135 : 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="flex"
                    >
                      <Plus size={12} />
                    </motion.span>
                  </span>
                  {isOpen ? t("viewLess") : t("viewMore")}
                </button>
              )}

              <AnimatePresence initial={false}>
                {!compact && isOpen && (
                  <motion.div
                    key="bio"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pt-4 text-[13px] leading-relaxed text-slate-500">
                      {bio}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
