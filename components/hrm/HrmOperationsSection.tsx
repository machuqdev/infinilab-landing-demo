"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import {
  MapPin,
  CalendarCheck,
  UtensilsCrossed,
  DoorOpen,
  Sparkles,
  ShieldAlert,
  Clock,
  CheckCircle2,
} from "lucide-react";

export default function HrmOperationsSection() {
  const t = useTranslations("hrm.operations");

  const ops = [
    {
      key: "attendance" as const,
      icon: MapPin,
      badge: "Anti-Fraud GPS/BSSID",
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
      accent: "text-emerald-400",
      glow: "group-hover:border-emerald-500/40",
      stat: "0 Ghost Punches",
    },
    {
      key: "leave" as const,
      icon: CalendarCheck,
      badge: "Dynamic Multi-Tier",
      badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
      accent: "text-blue-400",
      glow: "group-hover:border-blue-500/40",
      stat: "< 1hr Avg Approval",
    },
    {
      key: "canteen" as const,
      icon: UtensilsCrossed,
      badge: "Digital Meal Ordering",
      badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/30",
      accent: "text-amber-400",
      glow: "group-hover:border-amber-500/40",
      stat: "Zero Food Waste",
    },
    {
      key: "rooms" as const,
      icon: DoorOpen,
      badge: "Smart Room Booking",
      badgeColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
      accent: "text-indigo-400",
      glow: "group-hover:border-indigo-500/40",
      stat: "100% Conflict Free",
    },
  ];

  return (
    <section className="py-24 bg-[#0B1220] text-white relative overflow-hidden border-t border-white/10">
      <div className="max-container relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-sky-400/30 bg-sky-500/10 text-sky-400 text-xs font-semibold uppercase tracking-wider">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ops.map((op, idx) => {
            const Icon = op.icon;
            const title = t(`features.${op.key}.title`);
            const description = t(`features.${op.key}.description`);

            return (
              <motion.div
                key={op.key}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`group rounded-3xl border border-white/10 bg-slate-900/60 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${op.glow} backdrop-blur-sm`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <Icon className={`w-6 h-6 ${op.accent}`} />
                    </div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${op.badgeColor}`}>
                      {op.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                      {title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{op.stat}</span>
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

