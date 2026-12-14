"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Activity,
  Layers,
  Smartphone,
  CheckCircle2,
  Users,
  Search,
  Clock,
  Sparkles,
  MapPin,
  Utensils,
  CalendarCheck,
} from "lucide-react";

export default function HrmHero() {
  const t = useTranslations("hrm.hero");
  const tMock = useTranslations("hrm.mockup");
  const [activeTab, setActiveTab] = useState<"admin" | "recruitment" | "mobile">("admin");

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0F172A] via-[#111C35] to-[#0A0F1D] text-white pt-24 pb-20 lg:pt-32 lg:pb-32">
      {/* Background radial glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-tr from-[#0052CC]/30 via-indigo-500/20 to-sky-400/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute -top-32 right-0 w-[450px] h-[450px] bg-blue-600/20 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-container relative z-10">
        {/* Top Badges & Headings */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-sky-400/30 bg-sky-950/40 text-sky-300 text-xs sm:text-sm font-medium backdrop-blur-md shadow-lg shadow-sky-950/50"
          >
            <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
            <span>{t("badge")}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]"
          >
            {t("titlePart1")}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-300">
              {t("titleHighlight")}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            {t("description")}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#0052CC] hover:bg-[#0041A1] text-white font-semibold text-sm transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
            >
              <span>{t("ctaDemo")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#ecosystem"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white font-medium text-sm transition-all backdrop-blur-sm"
            >
              <span>{t("ctaArchitecture")}</span>
            </a>
          </motion.div>

          {/* Quick Stats Pill */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-400"
          >
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-sky-400" />
              <span>{t("activeEmployees")}</span>
            </div>
            <span className="hidden sm:inline text-slate-600">•</span>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{t("onTimeRate")}</span>
            </div>
            <span className="hidden sm:inline text-slate-600">•</span>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-amber-400" />
              <span>{t("screeningSpeed")}</span>
            </div>
          </motion.div>
        </div>

        {/* Interactive Showcase Mockup Container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-14 max-w-5xl mx-auto"
        >
          {/* Mockup Tabs Selector */}
          <div className="flex items-center justify-center p-1.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md max-w-md mx-auto mb-6">
            <button
              onClick={() => setActiveTab("admin")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === "admin"
                  ? "bg-[#0052CC] text-white shadow-md shadow-blue-900/40"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>{t("tabAdmin")}</span>
            </button>
            <button
              onClick={() => setActiveTab("recruitment")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === "recruitment"
                  ? "bg-[#0052CC] text-white shadow-md shadow-blue-900/40"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Search className="w-4 h-4" />
              <span>{t("tabRecruitment")}</span>
            </button>
            <button
              onClick={() => setActiveTab("mobile")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === "mobile"
                  ? "bg-[#0052CC] text-white shadow-md shadow-blue-900/40"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>{t("tabMobile")}</span>
            </button>
          </div>

          {/* Device / Mockup Window Frame */}
          <div className="rounded-3xl border border-white/15 bg-gradient-to-b from-slate-900/90 to-slate-950/95 shadow-[0_25px_80px_-20px_rgba(0,82,204,0.35)] backdrop-blur-xl overflow-hidden">
            {/* Top window header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/5">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="ml-3 text-xs font-mono text-slate-400">
                  {activeTab === "admin" && "slash-admin.infinilab.io/dashboard"}
                  {activeTab === "recruitment" && "slash-admin.infinilab.io/recruitment/ai-screening"}
                  {activeTab === "mobile" && "hrm-app://employee/dashboard"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {tMock("liveStatus")}
                </span>
              </div>
            </div>

            {/* Mockup Dynamic Content */}
            <div className="p-6 sm:p-8 min-h-[380px]">
              <AnimatePresence mode="wait">
                {activeTab === "admin" && (
                  <motion.div
                    key="admin"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <div>
                        <h2 className="text-lg font-bold text-white">{tMock("executiveDashboard")}</h2>
                        <p className="text-xs text-slate-400">{tMock("adminSubtitle")}</p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-mono text-sky-400 bg-sky-950/60 px-3 py-1.5 rounded-lg border border-sky-800/40">
                        <Clock className="w-3.5 h-3.5" />
                        <span>08:45 AM • Ho Chi Minh HQ</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                        <span className="text-xs text-slate-400">{tMock("totalStaff")}</span>
                        <div className="text-2xl font-bold text-white mt-1">1,428</div>
                        <span className="text-[11px] text-emerald-400 font-medium">+12 this month</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                        <span className="text-xs text-slate-400">{tMock("todayAttendance")}</span>
                        <div className="text-2xl font-bold text-emerald-400 mt-1">1,396</div>
                        <span className="text-[11px] text-slate-400">97.8% verified</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                        <span className="text-xs text-slate-400">{tMock("lateAlerts")}</span>
                        <div className="text-2xl font-bold text-amber-400 mt-1">14</div>
                        <span className="text-[11px] text-slate-400">Auto-notified</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                        <span className="text-xs text-slate-400">{tMock("pendingRequests")}</span>
                        <div className="text-2xl font-bold text-sky-400 mt-1">7</div>
                        <span className="text-[11px] text-slate-400">Requires review</span>
                      </div>
                    </div>

                    {/* Live table row sample */}
                    <div className="rounded-xl border border-white/10 bg-slate-950/40 p-4 space-y-3">
                      <div className="flex items-center justify-between text-xs text-slate-400 font-mono pb-2 border-b border-white/10">
                        <span>EMPLOYEE</span>
                        <span>DEPARTMENT</span>
                        <span>CHECK-IN</span>
                        <span>LOCATION</span>
                        <span>STATUS</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-200">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold">AL</div>
                          <span>Alex Le</span>
                        </div>
                        <span className="text-slate-400">AI Platform Squad</span>
                        <span className="font-mono">08:24:11 AM</span>
                        <span className="text-slate-400">BSSID InfiniLab_5G</span>
                        <span className="inline-flex px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-medium border border-emerald-500/30">Verified</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-200">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] font-bold">MT</div>
                          <span>Minh Tran</span>
                        </div>
                        <span className="text-slate-400">Frontend Core</span>
                        <span className="font-mono">08:41:03 AM</span>
                        <span className="text-slate-400">GPS Geofence HQ</span>
                        <span className="inline-flex px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-medium border border-emerald-500/30">Verified</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "recruitment" && (
                  <motion.div
                    key="recruitment"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <div>
                        <h2 className="text-lg font-bold text-white">{tMock("recruitmentTitle")}</h2>
                        <p className="text-xs text-slate-400">{tMock("recruitmentSubtitle")}</p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/50 px-3 py-1.5 rounded-lg border border-emerald-800/40">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>AI Screening: 48 CVs in queue</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                        <span className="text-xs text-slate-400">{tMock("candidateCount")}</span>
                        <div className="text-2xl font-bold text-white mt-1">324</div>
                        <span className="text-[11px] text-sky-400">Vectorized</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                        <span className="text-xs text-slate-400">{tMock("quizAvg")}</span>
                        <div className="text-2xl font-bold text-emerald-400 mt-1">87.5%</div>
                        <span className="text-[11px] text-slate-400">Technical test</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                        <span className="text-xs text-slate-400">{tMock("matchScore")}</span>
                        <div className="text-2xl font-bold text-purple-400 mt-1">96%</div>
                        <span className="text-[11px] text-slate-400">Top candidate</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                        <span className="text-xs text-slate-400">{tMock("instantDeploy")}</span>
                        <div className="text-2xl font-bold text-amber-400 mt-1">Ready</div>
                        <span className="text-[11px] text-slate-400">Auto-provision</span>
                      </div>
                    </div>

                    {/* Candidate 360 preview card */}
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/40 to-slate-900 border border-blue-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-600 flex items-center justify-center font-bold text-white text-sm">
                          SN
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-white text-sm">Sarah Nguyen</span>
                            <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-mono border border-purple-500/30">96% AI Match</span>
                          </div>
                          <p className="text-xs text-slate-400">Senior Fullstack Engineer • Node.js / React / Distributed Systems</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-emerald-400 font-mono">Quiz: 94/100 Passed</span>
                        <button className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-all shadow-md">
                          Deploy to HRM
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "mobile" && (
                  <motion.div
                    key="mobile"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <div>
                        <h2 className="text-lg font-bold text-white">{tMock("mobileTitle")}</h2>
                        <p className="text-xs text-slate-400">{tMock("mobileSubtitle")}</p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-mono text-sky-400 bg-sky-950/50 px-3 py-1.5 rounded-lg border border-sky-800/40">
                        <Smartphone className="w-3.5 h-3.5" />
                        <span>Expo React Native iOS / Android</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-xs font-medium text-white">{tMock("geofenceActive")}</span>
                          <p className="text-[11px] text-slate-400 mt-0.5">Office radius: 50m • Wifi BSSID matched</p>
                        </div>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
                        <Utensils className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-xs font-medium text-white">{tMock("lunchBooked")}</span>
                          <p className="text-[11px] text-slate-400 mt-0.5">Set A: Grilled Salmon • Ready 12:00 PM</p>
                        </div>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
                        <CalendarCheck className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-xs font-medium text-white">{tMock("leaveBalance")}</span>
                          <p className="text-[11px] text-slate-400 mt-0.5">Annual leave quota • Instant manager sync</p>
                        </div>
                      </div>
                    </div>

                    {/* Check-in CTA mockup */}
                    <div className="rounded-2xl bg-gradient-to-r from-blue-900/30 to-indigo-900/30 border border-blue-500/20 p-5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">CHECKED IN • 08:30 AM</span>
                          <h4 className="text-sm font-semibold text-white">Have a productive day at InfiniLab!</h4>
                        </div>
                      </div>
                      <div className="text-right hidden sm:block">
                        <span className="text-xs text-slate-400">Room booked today:</span>
                        <div className="text-xs font-semibold text-sky-300">Meeting Room Alpha (02:00 PM)</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
