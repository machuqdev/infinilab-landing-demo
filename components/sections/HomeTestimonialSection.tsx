"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { BRAND_ASSETS } from "@/lib/images";

const testimonialKeys = ["leoPham", "thuyNguyen", "sonTran"] as const;

const CARD_WIDTH = 600; // px, will be clamped by container
const GAP = 24;

export default function HomeTestimonialSection() {
  const t = useTranslations("home.testimonials");
  const tCommon = useTranslations("common");
  const testimonials = testimonialKeys.map((key) => ({
    quote: t(`items.${key}.quote`),
    name: t(`items.${key}.name`),
    role: t(`items.${key}.role`),
  }));
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [cardW, setCardW] = useState(CARD_WIDTH);

  // Measure actual card width on mount & resize
  useEffect(() => {
    const measure = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        // card takes full container width (max 600px)
        setCardW(Math.min(CARD_WIDTH, containerWidth));
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const x = useMotionValue(0);
  const dragStartX = useRef(0);

  const snapTo = useCallback(
    (index: number) => {
      const target = -(index * (cardW + GAP));
      animate(x, target, { type: "spring", stiffness: 300, damping: 30 });
      setCurrentIndex(index);
    },
    [cardW, x],
  );

  const goToPrevious = useCallback(() => {
    snapTo(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);
  }, [currentIndex, snapTo]);

  const goToNext = useCallback(() => {
    snapTo(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);
  }, [currentIndex, snapTo]);

  const handleDragStart = () => {
    dragStartX.current = x.get();
  };

  const handleDragEnd = (
    _: unknown,
    info: { offset: { x: number }; velocity: { x: number } },
  ) => {
    const threshold = cardW * 0.2;
    const offsetX = info.offset.x;
    const velocity = info.velocity.x;

    let newIndex = currentIndex;
    if (offsetX < -threshold || velocity < -500) {
      newIndex = Math.min(currentIndex + 1, testimonials.length - 1);
    } else if (offsetX > threshold || velocity > 500) {
      newIndex = Math.max(currentIndex - 1, 0);
    }
    snapTo(newIndex);
  };

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-container">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-[#0052CC]">
            {t("eyebrow")}
          </p>
          <h2 className="mt-4 text-2xl sm:text-3xl font-semibold text-[#0f172a]">
            {t("title")}
          </h2>
        </div>

        {/* Fixed-height draggable carousel */}
        <div
          ref={containerRef}
          className="mx-auto overflow-hidden"
          style={{ maxWidth: `${CARD_WIDTH}px` }}
        >
          <motion.div
            className="flex cursor-grab active:cursor-grabbing"
            style={{ x, gap: `${GAP}px` }}
            drag="x"
            dragConstraints={{
              left: -((testimonials.length - 1) * (cardW + GAP)),
              right: 0,
            }}
            dragElastic={0.12}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex-shrink-0 rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_-10px_rgba(15,23,42,0.1)] flex flex-col select-none"
                style={{
                  width: `${cardW}px`,
                  height: "480px",
                }}
              >
                {/* Inner content with fixed layout */}
                <div className="flex flex-col h-full p-7 sm:p-9">
                  {/* Avatar + Name */}
                  <div className="flex items-center gap-4 mb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full overflow-hidden bg-[#EEF3FF] flex-shrink-0">
                      <Image
                        src={BRAND_ASSETS.logoMark}
                        alt="Infinilab"
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                        draggable={false}
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-[#0f172a] text-[15px]">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-slate-500">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>

                  {/* Quote — fixed height, scrollable if overflow */}
                  <div className="flex-1 rounded-xl border border-slate-100 bg-[#F9FAFB] p-6 sm:p-7 overflow-y-auto">
                    <p className="text-[15px] leading-[1.85] text-[#1e293b]">
                      {testimonial.quote}
                    </p>
                  </div>

                  {/* Bottom row: arrows + Clutch */}
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          goToPrevious();
                        }}
                        aria-label={t("previousLabel")}
                        className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:text-slate-600 hover:border-slate-300 transition-colors"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          goToNext();
                        }}
                        aria-label={t("nextLabel")}
                        className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:text-slate-600 hover:border-slate-300 transition-colors"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>

                    {/* Clutch badge */}
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider leading-none mb-0.5">
                          {tCommon("social.reviewedOn")}
                        </p>
                        <p className="text-sm font-bold text-[#0f172a] leading-none">
                          {tCommon("social.clutch")}
                        </p>
                      </div>
                      <div className="flex items-center gap-0.5 text-[#E62415]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={13}
                            fill="currentColor"
                            strokeWidth={0}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] text-slate-400">
                        {t("reviewsLabel")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => snapTo(index)}
                aria-label={t("goToLabel", { number: index + 1 })}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-6 bg-[#0052CC]"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
