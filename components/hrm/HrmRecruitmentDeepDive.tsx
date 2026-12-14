"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import {
  Sparkles,
  FileText,
  UploadCloud,
  ClipboardCheck,
  UserCheck,
  Zap,
  CheckCircle,
  GraduationCap,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

export default function HrmRecruitmentDeepDive() {
  const t = useTranslations("hrm.recruitment");

  const steps = [
    {
      key: "step1" as const,
      icon: FileText,
      color: "from-blue-500 to-sky-400",
    },
    {
      key: "step2" as const,
      icon: UploadCloud,
      color: "from-indigo-500 to-blue-400",
    },
    {
      key: "step3" as const,
      icon: GraduationCap,
      color: "from-purple-500 to-indigo-400",
    },
    {
      key: "step4" as const,
      icon: ClipboardCheck,
      color: "from-pink-500 to-purple-400",
    },
    {
      key: "step5" as const,
      icon: Zap,
      color: "from-amber-400 to-orange-500",
    },
  ];

  return (
    <section className="py-24 bg-[#0F172A] text-white relative overflow-hidden border-t border-white/10">
      {/* Background glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-blue-600/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-container relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-purple-400/30 bg-purple-500/10 text-purple-400 text-xs font-semibold uppercase tracking-wider">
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

        {/* 2-Column: Stepper on Left, Interactive Live Candidate 360 Card on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Stepper Pipeline (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const stepNumber = t(`stages.${step.key}.number`);
              const stepTitle = t(`stages.${step.key}.title`);
              const stepDesc = t(`stages.${step.key}.description`);

              return (
                <motion.div
                  key={step.key}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-sky-500/30 transition-all hover:bg-white/[0.07]"
                >
                  <div
                    className={`w-12 h-12 shrink-0 rounded-xl bg-gradient-to-tr ${step.color} flex items-center justify-center text-white font-bold shadow-md`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-sky-400 font-semibold tracking-wider">
                        PHASE {stepNumber}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{stepTitle}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{stepDesc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Candidate 360 Visual Card (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 rounded-3xl border border-white/15 bg-gradient-to-b from-slate-900 to-slate-950 p-6 sm:p-8 shadow-2xl backdrop-blur-xl space-y-6"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="text-xs font-mono text-slate-400">CANDIDATE DOSSIER #8492</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
                <CheckCircle className="w-3.5 h-3.5" />
                {t("candidateCard.status")}
              </span>
            </div>

            {/* Candidate Header */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-blue-500/20">
                NM
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">{t("candidateCard.name")}</h4>
                <p className="text-sm text-slate-300">{t("candidateCard.role")}</p>
                <span className="text-xs text-slate-400">{t("candidateCard.experience")}</span>
              </div>
            </div>

            {/* Metrics Chips */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                  <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
                  <span>Semantic Match</span>
                </div>
                <div className="text-lg font-bold text-purple-300 font-mono">
                  {t("candidateCard.score")}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                  <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Exam Score</span>
                </div>
                <div className="text-lg font-bold text-emerald-300 font-mono">
                  {t("candidateCard.examResult")}
                </div>
              </div>
            </div>

            {/* Competency radar / breakdown mock */}
            <div className="space-y-3 p-4 rounded-xl bg-slate-950/60 border border-white/10">
              <span className="text-xs font-mono text-slate-400">SKILL WEIGHTING MATRIX</span>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>System Architecture & NestJS</span>
                    <span className="font-mono text-sky-400">95%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-sky-400 rounded-full w-[95%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>React 19 & Frontend Telemetry</span>
                    <span className="font-mono text-indigo-400">92%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-indigo-400 rounded-full w-[92%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Distributed Redis & Mongo</span>
                    <span className="font-mono text-emerald-400">90%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full w-[90%]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Instant Deploy Action Button */}
            <button className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-sm transition-all shadow-lg shadow-emerald-900/40">
              <UserCheck className="w-4 h-4" />
              <span>Instant Deployment to Slash Admin</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

