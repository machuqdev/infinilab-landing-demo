"use client";

import { useState, useEffect } from "react";
import { getCandidateProfile } from "@/lib/candidate-storage";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import {
  ChevronDown,
  Menu,
  X,
  Mail,
  Phone,
  ShieldCheck,
  Gauge,
  Wand2,
  Cloud,
  Server,
  Grid3x3,
  Cog,
  Bot,
  Layers,
} from "lucide-react";

import { useSolutions } from "@/lib/solutions-data";
import { PRODUCTS_CATALOG } from "@/lib/products-data";
import { useAuth } from "@/context/AuthContext";
import { User as UserIcon, LogOut, LogIn, UserPlus, Send, Bookmark, Briefcase } from 'lucide-react';

const partnerLogos = [
  { key: "aws", logo: "/images/partners/amazon_web_services_logo.svg" },
  { key: "googleCloud", logo: "/images/partners/google_cloud_logo.svg" },
  { key: "microsoft", logo: "/images/partners/microsoft_logo.svg" },
  { key: "salesforce", logo: "/images/partners/salesforce.com_logo.svg" },
];

const partnerNames: Record<string, string> = {
  aws: "AWS",
  googleCloud: "Google Cloud",
  microsoft: "Microsoft",
  salesforce: "Salesforce",
};

export default function Header() {
  const t = useTranslations();
  const locale = (useLocale() === "en" ? "en" : "vi") as "vi" | "en";
  const solutions = useSolutions();
  const { user, isAuthenticated, logout } = useAuth();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [userAvatar, setUserAvatar] = useState<string>('');

  useEffect(() => {
    if (user) {
      const p = getCandidateProfile(user);
      setUserAvatar(p.avatarUrl || user.photo?.path || (user as any).picture || '');
    } else {
      setUserAvatar('');
    }

    const handleProfileUpdate = (e: any) => {
      if (e.detail?.avatarUrl !== undefined) {
        setUserAvatar(e.detail.avatarUrl || '');
      }
    };

    window.addEventListener('infinilab_profile_updated', handleProfileUpdate);
    return () => {
      window.removeEventListener('infinilab_profile_updated', handleProfileUpdate);
    };
  }, [user]);

  const businessChallenges = [
    { label: t("header.solutionsMenu.challenges.digitalTransformation"), href: "/solutions", icon: Wand2 },
    { label: t("header.solutionsMenu.challenges.security"), href: "/solutions", icon: ShieldCheck },
    { label: t("header.solutionsMenu.challenges.automation"), href: "/solutions/ai-automation", icon: Cog },
    { label: t("header.solutionsMenu.challenges.efficiency"), href: "/solutions", icon: Gauge },
  ];

  const industryFocus = [
    { label: t("header.solutionsMenu.industries.bankingFinance"), href: "/industries/banking-finance" },
    { label: t("header.solutionsMenu.industries.beautyWellness"), href: "/industries/beauty-wellness" },
    { label: t("header.solutionsMenu.industries.education"), href: "/industries/education" },
    { label: t("header.solutionsMenu.industries.retail"), href: "/industries/retail" },
    { label: t("header.solutionsMenu.industries.transportation"), href: "/industries/transportation" },
  ];

  const company = [
    { label: t("header.companyMenu.links.about"), href: "/company/about" },
    { label: t("header.companyMenu.links.whyUs"), href: "/company/why-us" },
    { label: t("header.companyMenu.links.team"), href: "/company/team" },
    { label: t("header.companyMenu.links.careers"), href: "/company/careers" },
  ];

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);

  const closeAll = () => {
    setMobileOpen(false);
    setMobileProductsOpen(false);
    setMobileSolutionsOpen(false);
    setMobileCompanyOpen(false);
  };

  return (
    <header className="bg-white/95 backdrop-blur-lg border-b border-slate-200/70 sticky top-0 z-50 shadow-sm">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-6 xl:gap-10">
          <Logo />


          <div className="hidden lg:flex flex-1 items-center justify-end gap-4 xl:gap-6 ml-6 xl:ml-12">
            <nav className="flex items-center gap-3.5 lg:gap-5 xl:gap-6 2xl:gap-7 text-xs lg:text-[13px] xl:text-sm font-medium text-slate-700">
              <Link href="/" className="whitespace-nowrap transition hover:text-[#0052CC]">
                {t("common.nav.home")}
              </Link>

              <div className="group relative static">
                <Link
                  href="/products"
                  className="whitespace-nowrap relative inline-flex items-center gap-1 transition hover:text-[#0052CC] after:absolute after:top-full after:left-0 after:h-10 after:w-full after:content-['']"
                >
                  {t("common.nav.products")} <ChevronDown size={14} />
                </Link>
                <div className="invisible absolute left-1/2 top-full z-40 mt-3 w-[min(780px,92vw)] -translate-x-1/2 rounded-3xl border border-slate-200 bg-white p-7 opacity-0 shadow-2xl shadow-black/10 transition-all group-hover:visible group-hover:opacity-100">
                  <div className="grid grid-cols-[1.45fr_0.95fr] gap-7">
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                          {locale === "vi" ? "14 Sản phẩm giải pháp" : "14 Product Platforms"}
                        </p>
                        <Link
                          href="/products"
                          className="text-xs font-semibold text-[#0052CC] hover:underline"
                        >
                          {t("common.nav.viewAll")} →
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                        {PRODUCTS_CATALOG.map((item) => (
                          <Link
                            key={item.slug}
                            href={`/products/${item.slug}`}
                            className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-[#F8FBFF] hover:text-[#0052CC] transition"
                          >
                            <span className="font-mono text-[10px] font-bold text-[#0052CC]">
                              {String(item.id).padStart(2, "0")}
                            </span>
                            <span className="truncate">{item.shortTitle[locale]}</span>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="border-l border-slate-100 pl-6 flex flex-col justify-between gap-4">
                      <Link
                        href="/products#ai-agents"
                        className="rounded-2xl bg-[#0B1220] p-5 text-white hover:bg-slate-900 transition block"
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-300">
                          <Bot size={12} />
                          GBN & Infinilab
                        </span>
                        <h4 className="mt-2.5 text-sm font-bold text-white">
                          {locale === "vi" ? "Hệ Sinh Thái AI Agent" : "Autonomous AI Agents"}
                        </h4>
                        <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                          {locale === "vi"
                            ? "Khám phá bộ đôi AI Agent từ GBN và các tác tử tự hành chuyên sâu."
                            : "Explore GBN flagship AI Agents and autonomous enterprise workflows."}
                        </p>
                        <span className="mt-3 inline-flex text-xs font-semibold text-sky-300">
                          {t("common.cta.learnMore")} →
                        </span>
                      </Link>

                      <Link
                        href="/products"
                        className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-800 hover:border-[#0052CC] hover:text-[#0052CC] transition"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Layers size={14} className="text-[#0052CC]" />
                          <span>{locale === "vi" ? "Tổng quan 14 sản phẩm" : "All 14 Products Overview"}</span>
                        </span>
                        <span>→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group relative static">
                <button className="whitespace-nowrap relative inline-flex items-center gap-1 transition hover:text-[#0052CC] after:absolute after:top-full after:left-0 after:h-10 after:w-full after:content-['']">
                  {t("common.nav.solutions")} <ChevronDown size={14} />
                </button>
                <div className="invisible absolute left-1/2 top-full z-40 mt-3 w-[min(920px,92vw)] -translate-x-1/2 rounded-3xl border border-slate-200 bg-white p-8 opacity-0 shadow-2xl shadow-black/10 transition-all group-hover:visible group-hover:opacity-100">
                  <div className="grid grid-cols-[0.85fr_1.3fr_0.9fr] gap-8">
                    <div>
                      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                        {t("header.solutionsMenu.servicesLabel")}
                      </p>
                      <ul className="flex flex-col gap-3">
                        {solutions.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="text-sm text-slate-700 transition hover:text-[#0052CC]"
                            >
                              {item.title}
                            </Link>
                          </li>
                        ))}
                        <li className="pt-2 border-t border-slate-100 mt-1">
                          <Link
                            href="/case-studies"
                            className="flex items-center justify-between text-sm font-semibold text-[#0052CC] hover:text-[#0041a1] transition group/cs"
                          >
                            <span>{t("common.nav.caseStudies")}</span>
                            <span className="text-xs transition-transform group-hover/cs:translate-x-1">→</span>
                          </Link>
                        </li>
                      </ul>
                    </div>

                    <div className="relative border-x border-slate-100 px-8">
                      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                        {t("header.solutionsMenu.challengesLabel")}
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {businessChallenges.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.label}
                              href={item.href}
                              className="group/card flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-[#0052CC] hover:bg-[#F8FBFF]"
                            >
                              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF3FF] text-[#0052CC]">
                                <Icon size={18} />
                              </span>
                              <span className="text-sm font-medium text-slate-800 group-hover/card:text-[#0052CC]">
                                {item.label}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pl-4">
                      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                        {t("header.solutionsMenu.industryLabel")}
                      </p>
                      <ul className="flex flex-col gap-3">
                        {industryFocus.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              className="text-sm text-slate-700 transition hover:text-[#0052CC]"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href="/industries"
                        className="mt-4 inline-flex text-sm font-semibold text-[#0052CC] hover:underline"
                      >
                        {t("common.nav.viewAll")}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group relative static">
                <button className="whitespace-nowrap relative inline-flex items-center gap-1 transition hover:text-[#0052CC] after:absolute after:top-full after:left-0 after:h-10 after:w-full after:content-['']">
                  {t("common.nav.company")} <ChevronDown size={14} />
                </button>
                <div className="invisible absolute left-1/2 top-full z-40 mt-3 w-[min(560px,90vw)] -translate-x-1/2 rounded-3xl border border-slate-200 bg-white p-8 opacity-0 shadow-2xl shadow-black/10 transition-all group-hover:visible group-hover:opacity-100">
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <div className="mb-3 flex min-h-[32px] items-end">
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                          {t("header.companyMenu.exploreLabel")}
                        </p>
                      </div>
                      <ul className="flex flex-col gap-2">
                        {company.map((item) => (
                          <li key={item.href + item.label} className="flex h-8 items-center">
                            <Link
                              href={item.href}
                              className="inline-block text-[15px] font-medium text-slate-700 transition-all hover:translate-x-1 hover:text-[#0052CC]"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-l border-slate-100 pl-8">
                      <div className="mb-3 flex min-h-[32px] items-end">
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                          {t("header.companyMenu.partnershipsLabel")}
                        </p>
                      </div>
                      <ul className="flex flex-col gap-2">
                        {partnerLogos.map((item) => {
                          const name = partnerNames[item.key];
                          return (
                            <li key={item.key} className="flex h-8 items-center gap-3">
                              <span className="flex w-8 items-center justify-center bg-transparent">
                                <img src={item.logo} alt={name} className="max-h-5 max-w-full object-contain" />
                              </span>
                              <span className="text-[14px] font-medium text-slate-700">{name}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>



              <Link href="/news" className="whitespace-nowrap transition hover:text-[#0052CC]">
                {t("common.nav.news")}
              </Link>

              <Link href="/careers" className="whitespace-nowrap transition hover:text-[#0052CC] flex items-center gap-1.5">
                <span>{t("common.nav.careers")}</span>
                <span className="rounded-full bg-[#0052CC]/10 text-[#0052CC] text-[10px] font-bold px-1.5 py-0.5">Hot</span>
              </Link>
            </nav>

            <div className="flex items-center gap-2.5 xl:gap-3.5 2xl:gap-4 shrink-0 ml-3 xl:ml-5 pl-3 xl:pl-5 border-l border-slate-200/70">
              <div className="hidden 2xl:flex flex-col text-right text-[10px] uppercase tracking-wider text-slate-400 whitespace-nowrap">
                <span>{t("header.clientSupport")}</span>
                <span className="text-slate-900 font-semibold">{t("header.phone")}</span>
              </div>
              <LanguageSwitcher />

              {/* ─── User Authentication Status ─── */}
              {isAuthenticated && user ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1 pl-1.5 pr-2.5 hover:bg-slate-100 hover:border-slate-300 transition"
                  >
                    {userAvatar ? (
                      <img
                        src={userAvatar}
                        alt="Avatar"
                        className="h-7 w-7 rounded-full object-cover border border-blue-200/80 shadow-xs"
                      />
                    ) : (
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-[#0052CC] to-[#2684FF] text-[11px] font-bold text-white shadow-xs">
                        {user.firstName?.[0] || user.lastName?.[0] || 'U'}
                      </div>
                    )}
                    <span className="hidden sm:inline text-xs font-semibold text-slate-700 max-w-[100px] truncate">
                      {user.firstName || user.lastName || 'User'}
                    </span>
                    <ChevronDown size={13} className={`text-slate-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {userMenuOpen && (
                    <div
                      className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xl shadow-slate-900/10 z-50 animate-in fade-in zoom-in-95 duration-150"
                      onMouseLeave={() => setUserMenuOpen(false)}
                    >
                      <div className="flex items-center gap-2.5 px-3 py-2 border-b border-slate-100 mb-1">
                        {userAvatar ? (
                          <img
                            src={userAvatar}
                            alt="Avatar"
                            className="h-8 w-8 rounded-full object-cover border border-blue-200/80 shrink-0"
                          />
                        ) : (
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0052CC] text-xs font-bold text-white">
                            {user.firstName?.[0] || user.lastName?.[0] || 'U'}
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="font-bold text-slate-900 text-xs truncate">
                            {user.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : 'Tài khoản người dùng'}
                          </div>
                          <div className="text-[11px] text-slate-400 truncate mt-0.5">
                            {user.email || user.phone || 'Thành viên Infinilab'}
                          </div>
                        </div>
                      </div>

                      <Link
                        href="/profile?tab=profile"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0052CC] transition"
                      >
                        <UserIcon size={14} />
                        <span>Hồ sơ cá nhân & CV</span>
                      </Link>

                      <Link
                        href="/profile?tab=applied"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0052CC] transition"
                      >
                        <Send size={14} />
                        <span>Việc đã ứng tuyển</span>
                      </Link>

                      <Link
                        href="/profile?tab=saved"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0052CC] transition"
                      >
                        <Bookmark size={14} />
                        <span>Việc đã lưu</span>
                      </Link>

                      <Link
                        href="/careers"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0052CC] transition"
                      >
                        <Briefcase size={14} />
                        <span>Cơ hội việc làm</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 transition"
                      >
                        <LogOut size={14} />
                        <span>Đăng xuất</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className="whitespace-nowrap rounded-full border border-slate-200 bg-white hover:border-[#0052CC] hover:text-[#0052CC] text-slate-700 px-3.5 xl:px-4 py-1.5 xl:py-2 text-xs xl:text-sm font-semibold transition-all shadow-2xs hover:shadow-sm flex items-center gap-1.5"
                >
                  <LogIn size={14} className="text-[#0052CC]" />
                  <span>{t("common.nav.login") || "Đăng nhập"}</span>
                </Link>
              )}

              <Link
                href="/contact"
                className="whitespace-nowrap rounded-full bg-[#0052CC] px-4 xl:px-5 py-2 xl:py-2.5 text-xs xl:text-sm font-semibold text-white transition hover:bg-[#0041a1] shadow-xs"
              >
                {t("common.nav.contact")}
              </Link>
            </div>
          </div>


          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
            <LanguageSwitcher />
            <Link
              href="/contact"
              title={t("common.nav.contactUs")}
              className="flex h-9 sm:h-10 items-center justify-center gap-1.5 rounded-full bg-[#0052CC] hover:bg-[#0041a1] px-2.5 sm:px-4 text-xs sm:text-sm font-semibold text-white shadow-sm shadow-[#0052CC]/20 transition-all shrink-0"
            >
              <Mail size={16} className="shrink-0" />
              <span className="hidden sm:inline whitespace-nowrap">{t("common.nav.contact")}</span>
            </Link>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-colors shrink-0"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>


        {mobileOpen && (
          <div className="lg:hidden mt-4 border-t border-slate-100 pt-4 pb-2">
            <nav className="flex flex-col gap-1 text-sm font-medium text-slate-700">
              <Link
                href="/"
                onClick={closeAll}
                className="rounded-xl px-3 py-2.5 hover:bg-slate-50"
              >
                {t("common.nav.home")}
              </Link>

              <button
                type="button"
                onClick={() => setMobileProductsOpen((v) => !v)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-slate-50"
              >
                {t("common.nav.products")}
                <ChevronDown
                  size={16}
                  className={`transition-transform ${mobileProductsOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileProductsOpen && (
                <div className="ml-3 flex flex-col gap-1 border-l border-slate-100 pl-3">
                  <Link
                    href="/products"
                    onClick={closeAll}
                    className="rounded-xl px-3 py-2 text-sm font-semibold text-[#0052CC] hover:bg-slate-50"
                  >
                    {locale === "vi" ? "Tổng quan 14 Sản phẩm" : "14 Products Overview"}
                  </Link>
                  <Link
                    href="/products#ai-agents"
                    onClick={closeAll}
                    className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    {locale === "vi" ? "AI Agent & GBN Series" : "AI Agents & GBN Series"}
                  </Link>
                  {PRODUCTS_CATALOG.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/products/${item.slug}`}
                      onClick={closeAll}
                      className="rounded-xl px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-50"
                    >
                      #{String(item.id).padStart(2, "0")} {item.shortTitle[locale]}
                    </Link>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => setMobileSolutionsOpen((v) => !v)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-slate-50"
              >
                {t("common.nav.solutions")}
                <ChevronDown
                  size={16}
                  className={`transition-transform ${mobileSolutionsOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileSolutionsOpen && (
                <div className="ml-3 flex flex-col gap-4 border-l border-slate-100 pl-3">
                  <div>
                    <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                      {t("header.solutionsMenu.servicesLabel")}
                    </p>
                    <div className="flex flex-col gap-1">
                      {solutions.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeAll}
                          className="rounded-xl px-3 py-2 text-slate-600 hover:bg-slate-50"
                        >
                          {item.title}
                        </Link>
                      ))}
                      <Link
                        href="/case-studies"
                        onClick={closeAll}
                        className="rounded-xl px-3 py-2 text-sm font-semibold text-[#0052CC] hover:bg-slate-50 flex items-center justify-between"
                      >
                        <span>{t("common.nav.caseStudies")}</span>
                        <span className="text-xs">→</span>
                      </Link>
                    </div>
                  </div>
                  <div>
                    <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                      {t("header.solutionsMenu.industryLabel")}
                    </p>
                    <div className="flex flex-col gap-1">
                      {industryFocus.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={closeAll}
                          className="rounded-xl px-3 py-2 text-slate-600 hover:bg-slate-50"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => setMobileCompanyOpen((v) => !v)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-slate-50"
              >
                {t("common.nav.company")}
                <ChevronDown
                  size={16}
                  className={`transition-transform ${mobileCompanyOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileCompanyOpen && (
                <div className="ml-3 flex flex-col gap-1 border-l border-slate-100 pl-3">
                  {company.map((item) => (
                    <Link
                      key={item.href + item.label}
                      href={item.href}
                      onClick={closeAll}
                      className="rounded-xl px-3 py-2 text-slate-600 hover:bg-slate-50"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}



              <Link
                href="/news"
                onClick={closeAll}
                className="rounded-xl px-3 py-2.5 hover:bg-slate-50 font-semibold text-[#0052CC]"
              >
                Tin tức & Blog
              </Link>

              {/* Mobile Auth Status */}
              <div className="pt-2 border-t border-slate-100 mt-2">
                {isAuthenticated && user ? (
                  <div className="flex items-center justify-between px-3 py-2 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-2.5">
                      {userAvatar ? (
                        <img
                          src={userAvatar}
                          alt="Avatar"
                          className="h-8 w-8 rounded-full object-cover border border-blue-200/80 shrink-0"
                        />
                      ) : (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0052CC] text-xs font-bold text-white">
                          {user.firstName?.[0] || 'U'}
                        </div>
                      )}
                      <div className="text-xs font-semibold text-slate-800 truncate max-w-[140px]">
                        {user.firstName || 'Tài khoản'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        closeAll();
                        logout();
                      }}
                      className="text-xs font-bold text-red-600 flex items-center gap-1"
                    >
                      <LogOut size={13} />
                      <span>Đăng xuất</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    onClick={closeAll}
                    className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-semibold text-slate-800 hover:border-[#0052CC] hover:text-[#0052CC] hover:bg-slate-50 transition shadow-2xs"
                  >
                    <LogIn size={15} className="text-[#0052CC]" />
                    <span>{t("common.nav.login") || "Đăng nhập"}</span>
                  </Link>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-3">
                <div className="text-xs uppercase tracking-[0.25em] text-slate-400">
                  {t("header.clientSupportMobile")}
                </div>
                <a href="tel:+84393408989" className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                  <Phone size={16} className="text-[#0052CC]" />
                  <span>{t("header.phone")}</span>
                </a>
                <Link
                  href="/contact"
                  onClick={closeAll}
                  className="mt-1 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0052CC] hover:bg-[#0041a1] py-3 text-sm font-bold text-white shadow-md shadow-[#0052CC]/20 transition-all"
                >
                  <Mail size={16} />
                  <span>{t("common.nav.contactUs")}</span>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
