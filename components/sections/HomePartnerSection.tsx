"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue } from "framer-motion";
import { useTranslations } from "next-intl";

const partners = [
  {
    src: "/images/partners/edushine.png",
    alt: "Edushine",
  },
  {
    src: "/images/partners/fcheck-300x51.png",
    alt: "FCheck",
  },
  {
    src: "/images/partners/giasu-300x106.png",
    alt: "Gia Su Thach That",
  },
  {
    src: "/images/partners/hectagon-300x49.png",
    alt: "Hectagon",
  },
  {
    src: "/images/partners/hola-300x51.png",
    alt: "Hola",
  },
  {
    src: "/images/partners/inet-300x300.png",
    alt: "iNet",
  },
  {
    src: "/images/partners/osam.png",
    alt: "Osam",
  },
  {
    src: "/images/partners/solazu-300x74.png",
    alt: "Solazu",
  },
  {
    src: "/images/partners/unikom.png",
    alt: "Unikom",
  },
  {
    src: "/images/partners/vmo-300x212.jpg",
    alt: "VMO",
  },
  {
    src: "/images/partners/varmeta-300x300.webp",
    alt: "VarMeta",
  },
  {
    src: "/images/partners/sotatek.jpg",
    alt: "SotaTek",
  },
  {
    src: "/images/partners/genieteach.png",
    alt: "GenieTeach",
  },
  {
    src: "/images/partners/24karat-300x93.png",
    alt: "24Karat",
  },
  {
    src: "/images/partners/acv-300x46.png",
    alt: "ACV",
  },
  {
    src: "/images/partners/baokim.png",
    alt: "BaoKim",
  },
  {
    src: "/images/partners/devdroup-300x145.png",
    alt: "DevGroup",
  },
];

// Duplicate list for infinite loop
const track = [...partners, ...partners];

export default function HomePartnerSection() {
  const t = useTranslations("home.partnerMarquee");
  const x = useMotionValue(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const [loopWidth, setLoopWidth] = useState(0);

  useEffect(() => {
    const element = trackRef.current;
    if (!element) return;

    const measure = () => {
      const currentElement = trackRef.current;
      if (!currentElement) return;

      setLoopWidth(currentElement.scrollWidth / 2);
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(element);

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!loopWidth) return;

    const unsubscribe = x.on("change", (latest) => {
      if (latest <= -loopWidth) {
        x.set(latest + loopWidth);
      } else if (latest > 0) {
        x.set(latest - loopWidth);
      }
    });

    return unsubscribe;
  }, [loopWidth, x]);

  useEffect(() => {
    if (!loopWidth) return;

    let frame: number;
    const speed = 0.45;

    const animate = () => {
      if (!isDragging.current) {
        x.set(x.get() - speed);
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [loopWidth, x]);

  return (
    <section className="bg-white pt-16 pb-6">
      <div className="max-container">
        <div className="mb-12 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.35em] text-slate-500">
            {t("eyebrow")}
          </p>

          <h2 className="mt-4 text-3xl font-semibold text-slate-900 md:text-4xl">
            {t("title")}
          </h2>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 py-8">
          <motion.div
            ref={trackRef}
            className="flex w-max cursor-grab gap-6 px-6 active:cursor-grabbing"
            style={{ x }}
            drag="x"
            dragElastic={0.03}
            dragMomentum={false}
            dragConstraints={{ left: -100000, right: 100000 }}
            onDragStart={() => {
              isDragging.current = true;
            }}
            onDragEnd={() => {
              isDragging.current = false;
            }}
          >
            {track.map((partner, index) => (
              <div
                key={index}
                className="flex h-32 w-[220px] flex-shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg"
              >
                <Image
                  src={partner.src}
                  alt={partner.alt}
                  width={180}
                  height={80}
                  draggable={false}
                  unoptimized
                  className="h-auto max-h-16 w-auto object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
