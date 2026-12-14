"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface CompanyHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export default function CompanyHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: CompanyHeroProps) {
  return (
    <section className="relative overflow-hidden bg-white pt-16 pb-4 sm:pt-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-6 inline-flex rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500"
        >
          {eyebrow}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.08 }}
          className="text-4xl sm:text-5xl lg:text-[52px] font-bold leading-[1.15] text-[#0f172a] mb-6"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.16 }}
          className="text-lg text-slate-500 leading-relaxed"
        >
          {description}
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        className="max-w-5xl mx-auto px-6 mt-12"
      >
        <div className="relative aspect-[16/7] overflow-hidden rounded-[28px] shadow-[0_30px_80px_-30px_rgba(15,23,42,0.35)]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>
      </motion.div>
    </section>
  );
}
