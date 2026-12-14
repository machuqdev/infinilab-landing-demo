"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Home,
  Briefcase,
  Compass,
  LifeBuoy,
} from "lucide-react";

export default function NotFound() {
  let tNotFound: any;
  try {
    tNotFound = useTranslations("notFound");
  } catch (e) {
    tNotFound = (key: string) => "";
  }

  const title = tNotFound("title") || "Không tìm thấy trang yêu cầu";
  const desc =
    tNotFound("description") ||
    "Đường dẫn bạn vừa truy cập có thể đã hết hạn, bị thay đổi hoặc hệ thống không tìm thấy tài nguyên tương ứng.";
  const backHome = tNotFound("backHome") || "Quay về trang chủ";

  return (
    <div className="min-h-screen flex flex-col bg-[#070D1E] text-slate-100 relative overflow-hidden selection:bg-[#0052CC] selection:text-white">
      {/* Background Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[550px] h-[550px] rounded-full bg-[#0052CC]/15 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[#00D2FF]/12 blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-indigo-900/10 blur-[180px] pointer-events-none" />

      {/* Cyber Grid Lines Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b0f_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <Header />

      <main className="flex-1 flex items-center justify-center py-20 px-4 sm:px-6 relative z-10">
        <div className="max-w-2xl w-full text-center space-y-8 animate-in fade-in zoom-in-95 duration-300">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-sky-300 backdrop-blur-md shadow-inner">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            <span>Error 404 • Resource Not Found</span>
          </div>

          {/* Giant Number Illustration */}
          <div className="relative select-none py-2">
            <h1 className="text-8xl sm:text-9xl md:text-[13rem] font-black tracking-tighter leading-none bg-gradient-to-b from-white via-slate-200 to-slate-500/30 bg-clip-text text-transparent drop-shadow-2xl">
              404
            </h1>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex items-center justify-center pointer-events-none">
              <span className="px-6 py-2 rounded-2xl border border-sky-500/30 bg-[#0B1528]/80 text-sky-400 font-mono text-xs sm:text-sm tracking-widest uppercase shadow-2xl backdrop-blur-xl">
                404: PATH_NOT_LOCATED
              </span>
            </div>
          </div>

          {/* Headings */}
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              {title}
            </h2>
            <p className="max-w-lg mx-auto text-sm sm:text-base text-slate-300/80 leading-relaxed font-normal">
              {desc}
            </p>
          </div>

          {/* Navigation Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0052CC] hover:bg-[#0047b3] text-white px-6 py-3 text-sm font-semibold transition shadow-lg shadow-[#0052CC]/25 hover:shadow-[#0052CC]/40 hover:-translate-y-0.5"
            >
              <Home size={16} />
              <span>{backHome}</span>
            </Link>

            <Link
              href="/careers"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 backdrop-blur-sm shadow-sm"
            >
              <Briefcase size={16} className="text-sky-400" />
              <span>Cơ hội việc làm</span>
            </Link>

            <Link
              href="/solutions"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 backdrop-blur-sm shadow-sm"
            >
              <Compass size={16} className="text-indigo-400" />
              <span>Giải pháp công nghệ</span>
            </Link>
          </div>

          {/* Quick Help Card */}
          <div className="pt-6 border-t border-slate-800/80 max-w-md mx-auto">
            <div className="rounded-2xl border border-slate-800 bg-[#0B1528]/60 p-4 text-xs text-slate-400 flex items-center justify-between gap-4 backdrop-blur-sm">
              <div className="flex items-center gap-2.5 text-left">
                <LifeBuoy size={18} className="text-sky-400 shrink-0" />
                <span>Bạn cần hỗ trợ kỹ thuật hoặc báo lỗi đường dẫn?</span>
              </div>
              <Link
                href="/company/contact"
                className="text-sky-400 hover:text-sky-300 font-semibold shrink-0 hover:underline"
              >
                Liên hệ ngay →
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
