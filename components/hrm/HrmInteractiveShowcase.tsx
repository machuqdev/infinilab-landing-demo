"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import {
  Sparkles,
  Users,
  CheckCircle2,
  Clock,
  Briefcase,
  TrendingUp,
  MapPin,
  ChevronRight,
  Filter,
} from "lucide-react";

export default function HrmInteractiveShowcase() {
  const t = useTranslations("hrm.showcase");

  const sampleEmployees = [
    {
      id: "EMP-1042",
      name: "Tran Quoc Bao",
      dept: "DevOps & Cloud Infra",
      checkIn: "08:14 AM",
      mode: "BSSID Office-5G",
      statusKey: "statusOnTime",
      statusColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    },
    {
      id: "EMP-0988",
      name: "Nguyen Mai Anh",
      dept: "Product Design",
      checkIn: "08:26 AM",
      mode: "GPS Geofence HQ",
      statusKey: "statusOnTime",
      statusColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    },
    {
      id: "EMP-1102",
      name: "Le Hoang Dung",
      dept: "Backend Core",
      checkIn: "08:42 AM",
      mode: "Biometric FaceID",
      statusKey: "statusLate",
      statusColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    },
    {
      id: "EMP-0834",
      name: "Pham Thu Thao",
      dept: "People Operations",
      checkIn: "08:30 AM",
      mode: "Remote IP Verified",
      statusKey: "statusRemote",
      statusColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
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

        {/* Dashboard Frame */}
        <div className="max-w-5xl mx-auto rounded-3xl border border-white/15 bg-gradient-to-b from-slate-900/90 to-slate-950/95 shadow-2xl backdrop-blur-xl overflow-hidden p-6 sm:p-8 space-y-6">
          {/* Metrics Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Users className="w-3.5 h-3.5 text-sky-400" />
                <span>{t("metrics.totalEmployees")}</span>
              </div>
              <div className="text-2xl font-bold text-white mt-2">1,428</div>
              <span className="text-[11px] text-emerald-400 font-mono">100% active</span>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t("metrics.attendanceRate")}</span>
              </div>
              <div className="text-2xl font-bold text-emerald-400 mt-2">99.2%</div>
              <span className="text-[11px] text-slate-400 font-mono">Target: 98%</span>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>{t("metrics.avgWorkHours")}</span>
              </div>
              <div className="text-2xl font-bold text-amber-400 mt-2">8.2 hrs</div>
              <span className="text-[11px] text-slate-400 font-mono">Healthy balance</span>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Briefcase className="w-3.5 h-3.5 text-purple-400" />
                <span>{t("metrics.recruitingOpenings")}</span>
              </div>
              <div className="text-2xl font-bold text-purple-400 mt-2">18</div>
              <span className="text-[11px] text-purple-300 font-mono">AI active</span>
            </div>
          </div>

          {/* Table Header */}
          <div className="pt-4 border-t border-white/10 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h4 className="text-base font-bold text-white">{t("recentEmployees")}</h4>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Auto-refreshing every 30s</span>
              </div>
            </div>

            {/* Table Mockup */}
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-white/5 text-slate-400 font-mono uppercase tracking-wider border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">EMPLOYEE ID</th>
                      <th className="py-3 px-4">NAME</th>
                      <th className="py-3 px-4">DEPARTMENT</th>
                      <th className="py-3 px-4">CHECK-IN TIME</th>
                      <th className="py-3 px-4">METHOD</th>
                      <th className="py-3 px-4 text-right">STATUS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {sampleEmployees.map((emp) => (
                      <tr key={emp.id} className="hover:bg-white/[0.03] transition-colors">
                        <td className="py-3.5 px-4 font-mono text-slate-400">{emp.id}</td>
                        <td className="py-3.5 px-4 font-semibold text-white">{emp.name}</td>
                        <td className="py-3.5 px-4 text-slate-300">{emp.dept}</td>
                        <td className="py-3.5 px-4 font-mono text-slate-200">{emp.checkIn}</td>
                        <td className="py-3.5 px-4 text-slate-400">{emp.mode}</td>
                        <td className="py-3.5 px-4 text-right">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-medium ${emp.statusColor}`}
                          >
                            {t(emp.statusKey)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

