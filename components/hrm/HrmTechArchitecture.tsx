"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Zap,
  Lock,
  Code2,
  Sparkles,
  Database,
  Cpu,
  Layers,
  FileCheck,
} from "lucide-react";

export default function HrmTechArchitecture() {
  const t = useTranslations("hrm.techArchitecture");

  const highlights = [
    {
      key: "security" as const,
      icon: ShieldCheck,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10 border-emerald-500/30",
    },
    {
      key: "performance" as const,
      icon: Zap,
      color: "text-amber-400",
      bg: "bg-amber-500/10 border-amber-500/30",
    },
    {
      key: "audit" as const,
      icon: Lock,
      color: "text-sky-400",
      bg: "bg-sky-500/10 border-sky-500/30",
    },
    {
      key: "api" as const,
      icon: Code2,
      color: "text-indigo-400",
      bg: "bg-indigo-500/10 border-indigo-500/30",
    },
  ];

  const techStack = [
    { name: "NestJS v11", category: "Microservices Core" },
    { name: "TypeScript 5.x", category: "Type Safety" },
    { name: "Redis Cluster", category: "Distributed Cache" },
    { name: "MongoDB & Mongoose", category: "Document Database" },
    { name: "React 19 & Vite", category: "Admin Framework" },
    { name: "shadcn/ui & Tailwind", category: "Modern UI Primitives" },
    { name: "Expo & React Native", category: "Mobile Apps" },
    { name: "OpenAPI / Swagger", category: "API Specification" },
  ];

  return (
    <section className="py-24 bg-[#0F172A] text-white relative overflow-hidden border-t border-white/10">
      <div className="max-container relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-indigo-400/30 bg-indigo-500/10 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            {t("badge")}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            {t("title")}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            {t("description")}
          </p>
        </div>

        {/* 4 Feature Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            const title = t(`highlights.${item.key}.title`);
            const description = t(`highlights.${item.key}.description`);

            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 hover:border-white/20 transition-all backdrop-blur-sm space-y-3"
              >
                <div className={`w-12 h-12 rounded-2xl ${item.bg} border flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="text-base font-bold text-white">{title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Tech Stack Marquee-like grid */}
        <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-8">
          <div className="text-center mb-6">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
              ENTERPRISE TECHNOLOGY FOUNDATION
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-all text-center"
              >
                <div className="text-sm font-semibold text-white">{tech.name}</div>
                <div className="text-[11px] text-slate-400 font-mono mt-0.5">{tech.category}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

