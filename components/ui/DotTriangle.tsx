"use client";

import { motion } from "framer-motion";

export default function DotTriangle({ className = "" }: { className?: string }) {
  const rows = 9;

  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 220 150" className="h-full w-full overflow-visible">
        {Array.from({ length: rows }).map((_, row) => {
          const dotsInRow = row + 1;
          const y = 140 - row * 15;
          const spacing = 16;
          const startX = 110 - ((dotsInRow - 1) * spacing) / 2;
          return Array.from({ length: dotsInRow }).map((_, col) => (
            <motion.circle
              key={`${row}-${col}`}
              cx={startX + col * spacing}
              cy={y}
              r="3.2"
              fill="white"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: (rows - row) * 0.02 + col * 0.015,
                ease: "easeOut",
              }}
            />
          ));
        })}
      </svg>
    </div>
  );
}
