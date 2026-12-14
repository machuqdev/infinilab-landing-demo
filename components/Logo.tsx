"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function Logo({ className }: { className?: string }) {
  const t = useTranslations("common.nav");
  return (
    <Link 
      href="/" 
      className={`inline-flex items-center justify-center shrink-0 transition-opacity hover:opacity-90 leading-none ${className || ""}`} 
      aria-label={t("home")}
    >
      <Image
        src="/logo/logo full-02.png"
        width={170}
        height={44}
        alt="Infinilab"
        priority
        style={{ width: "auto", height: "36px" }}
        className="h-[30px] sm:h-[34px] md:h-[36px] w-auto object-contain block"
      />
    </Link>
  );
}
