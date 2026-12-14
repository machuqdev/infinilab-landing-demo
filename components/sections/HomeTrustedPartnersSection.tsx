"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const trustedPartners: { name: string; src: string; offset?: string }[] = [
    { name: "FPT Software", src: "/images/partners/fpt-software-1-150x150.png", offset: "sm:-mt-4" },
    { name: "SotaTek", src: "/images/partners/sotatek-150x150.jpg", offset: "sm:mt-12" },
    { name: "AWS Partner", src: "/images/partners/aws-150x150.png", offset: "sm:mt-4" },
    { name: "CMC Global", src: "/images/partners/cmc-150x150.jpg", offset: "sm:-mt-10" },
    { name: "Varmeta", src: "/images/partners/varmeta-150x150.webp", offset: "sm:mt-16" },
    { name: "Mobifone", src: "/images/partners/icon_webmobifone-150x150.png", offset: "sm:-mt-2" },
    { name: "VMO", src: "/images/partners/vmo-150x150.jpg", offset: "sm:mt-8" },
];

function PartnerBadge({ name, src }: { name: string; src: string }) {
    if (src) {
        return (
            <div className="group flex items-center justify-center p-2 transition-all duration-500 hover:scale-110 hover:-translate-y-2">
                <Image
                    src={src}
                    alt={name}
                    width={180}
                    height={90}
                    unoptimized
                    className="w-[110px] sm:w-[150px] lg:w-[170px] h-auto max-h-[70px] sm:max-h-[90px] object-contain drop-shadow-sm transition-all duration-500 group-hover:drop-shadow-[0_20px_20px_rgba(0,82,204,0.15)]"
                />
            </div>
        );
    }

    // Fallback shown until a real logo URL is provided.
    return (
        <div
            title={`${name} — add logo URL in trustedPartners`}
            className="flex h-16 w-28 sm:h-20 sm:w-36 flex-col items-center justify-center gap-1 text-center cursor-default transition-transform duration-300 hover:scale-105"
        >
            <span className="text-[14px] font-bold text-slate-700">{name}</span>
        </div>
    );
}

export default function HomeTrustedPartnersSection() {
    const t = useTranslations("home.trustedPartners");
    return (
        <section className="relative overflow-hidden bg-[#FAFCFF] pt-4 pb-16 sm:pt-6 sm:pb-20">
            {/* Creative glowing and grid background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[url('/assets/grid-pattern.svg')] opacity-[0.03]"></div>
                <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-[#0052CC]/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-sky-300/10 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid gap-10 lg:gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">

                    {/* Left: Info Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="max-w-lg lg:pr-8"
                    >
                        <span className="mb-6 inline-flex rounded-md bg-slate-100 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 shadow-sm">
                            {t("badge")}
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0f172a] leading-[1.15] mb-6 tracking-tight">
                            {t("title")}
                        </h2>
                        <p className="text-[16px] sm:text-[17px] text-slate-500 leading-[1.7]">
                            {t("description")}
                        </p>
                    </motion.div>

                    {/* Right: Scattered Logos */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                        className="relative w-full"
                    >
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-6 items-center justify-items-center">
                            {trustedPartners.map((partner, index) => (
                                <motion.div
                                    key={partner.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.6, delay: 0.1 + index * 0.1, type: "spring", stiffness: 100 }}
                                    className={`w-full flex justify-center ${partner.offset ?? ""}`}
                                >
                                    <PartnerBadge name={partner.name} src={partner.src} />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}