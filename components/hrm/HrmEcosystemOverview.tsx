"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import {
  Server,
  LayoutDashboard,
  Brain,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

export default function HrmEcosystemOverview() {
  const t = useTranslations("hrm.ecosystem");

  const pillars = [
    {
      key: "backend" as const,
      icon: Server,
      gradient: "from-blue-600/20 via-sky-600/10 to-transparent",
      badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
      borderColor: "border-blue-500/20 hover:border-blue-500/50",
      iconBg: "bg-blue-500/15 text-blue-400",
      specs: ["NestJS v11", "Redis Cluster", "MongoDB / SQL", "Swagger API v3"],
    },
    {
      key: "admin" as const,
      icon: LayoutDashboard,
      gradient: "from-indigo-600/20 via-blue-600/10 to-transparent",
      badgeColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
      borderColor: "border-indigo-500/20 hover:border-indigo-500/50",
      iconBg: "bg-indigo-500/15 text-indigo-400",
      specs: ["React 19 & Vite", "shadcn/ui & Tailwind", "Org Chart Tree", "Real-Time Telemetry"],
    },
    {
      key: "recruitment" as const,
      icon: Brain,
      gradient: "from-purple-600/20 via-pink-600/10 to-transparent",
      badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/30",
      borderColor: "border-purple-500/20 hover:border-purple-500/50",
      iconBg: "bg-purple-500/15 text-purple-400",
      specs: ["AI JD Drafting", "Bulk CV Parsing", "Online Exam Suite", "Instant Provisioning"],
    },
    {
      key: "mobile" as const,
      icon: Smartphone,
      gradient: "from-emerald-600/20 via-teal-600/10 to-transparent",
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
      borderColor: "border-emerald-500/20 hover:border-emerald-500/50",
      iconBg: "bg-emerald-500/15 text-emerald-400",
      specs: ["Expo & React Native", "Anti-Fraud GPS/BSSID", "Digital Canteen", "Room Reservations"],
    },
  ];

  return (
    <section id="ecosystem" className="py-24 bg-[#0B1220] text-white relative overflow-hidden">
      {/* Decorative gradient glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-container relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-400/30 bg-blue-500/10 text-blue-400 text-xs font-semibold uppercase tracking-wider">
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

        {/* 4 Pillar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            const tag = t(`pillars.${pillar.key}.tag`);
            const title = t(`pillars.${pillar.key}.title`);
            const description = t(`pillars.${pillar.key}.description`);

            return (
              <motion.div
                key={pillar.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`group relative rounded-3xl border ${pillar.borderColor} bg-slate-900/60 p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 backdrop-blur-sm flex flex-col justify-between`}
              >
                {/* Background soft glow inside card */}
                <div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${pillar.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
                />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-2xl ${pillar.iconBg} flex items-center justify-center font-bold`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className={`inline-flex px-3 py-1 rounded-full border ${pillar.badgeColor} text-[11px] font-mono tracking-wider font-semibold`}>
                        {tag}
                      </span>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
                      {title}
                    </h3>
                    <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 pt-6 mt-6 border-t border-white/10">
                  <div className="flex flex-wrap items-center gap-2">
                    {pillar.specs.map((spec) => (
                      <span
                        key={spec}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-xs font-mono"
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

