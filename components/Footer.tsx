"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Star, MapPin, Phone, Mail } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { BRAND_ASSETS } from "@/lib/images";

type IconProps = { size?: number };

function LinkedinIcon({ size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="8" cy="9" r="1.1" fill="currentColor" />
      <path d="M8 11.5V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M12 17v-3.2c0-1.3.9-2.3 2.1-2.3S16 12.5 16 13.8V17"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 11.5V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function FacebookIcon({ size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M13.5 21v-6.5h2l.3-2.4h-2.3V10.6c0-.7.2-1.2 1.2-1.2h1.2V7.2c-.2 0-1-.1-1.8-.1-1.8 0-3 1.1-3 3.1v1.9H9v2.4h2.1V21"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function XIcon({ size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function TiktokIcon({ size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14 3v10.5a3.5 3.5 0 1 1-3-3.46"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 3c.4 2.2 2 3.8 4.2 4.1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const socials = [
  { label: "LinkedIn", href: "#", icon: LinkedinIcon },
  { label: "Tiktok", href: "#", icon: TiktokIcon },
  { label: "x.com", href: "#", icon: XIcon },
  { label: "Facebook", href: "#", icon: FacebookIcon },
];

export default function Footer() {
  const t = useTranslations();

  const solutionsLinks = [
    { key: "aiAutomation", href: "/solutions/ai-automation" },
    { key: "webApp", href: "/solutions/web-app" },
    { key: "mobileApp", href: "/solutions/mobile-app" },
    { key: "blockchain", href: "/solutions/blockchain" },
    { key: "startupHub", href: "/solutions/startup-hub" },
    { key: "gameDevelopment", href: "/solutions/game-development" },
  ];

  const companyLinks = [
    { label: t("common.nav.products"), href: "/products" },
    { label: t("footer.company.about"), href: "/company/about" },
    { label: t("footer.company.whyUs"), href: "/company/why-us" },
    { label: t("footer.company.team"), href: "/company/team" },
    { label: t("footer.company.careers"), href: "/company/careers" },
    { label: t("footer.company.caseStudies"), href: "/case-studies" },
    { label: t("footer.company.news"), href: "/news" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#020817] text-slate-300">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.16),transparent_29%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="space-y-6">
            <Link href="/" className="inline-flex items-center transition-transform hover:-translate-y-0.5">
              <Image
                src={BRAND_ASSETS.logoMark}
                alt="Infinilab"
                width={160}
                height={42}
                style={{ width: "auto", height: "40px" }}
                className="h-[36px] sm:h-[40px] w-auto object-contain block"
                unoptimized
              />
            </Link>
            <p className="text-sm leading-7 text-slate-400">{t("footer.tagline")}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.28em] text-white mb-5">
              {t("footer.solutionsHeading")}
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              {solutionsLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-white">
                    {t(`solutions.items.${item.key}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.28em] text-white mb-5">
              {t("footer.companyHeading")}
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              {companyLinks.map((item) => (
                <li key={item.href + item.label}>
                  <Link href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-[0.28em] text-white">
              {t("footer.contactHeading")}
            </h4>
            <p className="text-sm text-slate-400">{t("footer.contactText")}</p>
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-[#0052CC] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0041a1]"
            >
              {t("footer.scheduleConsultation")}
            </Link>
          </div>
        </div>

        <div className="mt-16 border-t border-slate-700/60 pt-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-[#F59E0B]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <div className="text-xs leading-tight">
                <p className="uppercase tracking-[0.25em] text-slate-500">{t("common.social.reviewedOn")}</p>
                <p className="font-semibold text-white">
                  {t("common.social.clutch")}{" "}
                  <span className="text-slate-400 font-normal">{t("common.social.reviewsCount")}</span>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 text-sm text-slate-400 lg:max-w-xs">
              <MapPin size={16} className="mt-0.5 flex-shrink-0 text-slate-500" />
              <span>{t("footer.address")}</span>
            </div>

            <div className="flex flex-col gap-2 text-sm text-slate-400">
              <a href="tel:+84393408989" className="flex items-center gap-2 hover:text-white transition">
                <Phone size={16} className="text-slate-500" />
                (+84) 39-340-8989
              </a>
              <a href="mailto:contact@infinilab.asia" className="flex items-center gap-2 hover:text-white transition">
                <Mail size={16} className="text-slate-500" />
                contact@infinilab.asia
              </a>
            </div>

            <div className="flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-slate-300 transition hover:border-[#0052CC] hover:text-white"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-700/60 pt-8 text-sm text-slate-500 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>{t("footer.copyright")}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="#" className="transition hover:text-white">
              {t("footer.terms")}
            </Link>
            <Link href="#" className="transition hover:text-white">
              {t("footer.privacy")}
            </Link>
            <div className="pl-2 border-l border-slate-800">
              <LanguageSwitcher variant="dark" direction="up" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
