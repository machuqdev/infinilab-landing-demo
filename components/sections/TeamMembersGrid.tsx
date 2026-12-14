"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useTranslations } from "next-intl";

interface MemberDef {
  name: string;
  roleKey: string;
  image: string;
}

const rawMembers: MemberDef[] = [
  {
    name: "Duc Le",
    roleKey: "duc",
    image: "/images/team/duc-ai.png",
  },
  {
    name: "Viet Tran",
    roleKey: "viet",
    image: "/images/team/viet.png",
  },
  {
    name: "Thanh Pham",
    roleKey: "thanh",
    image: "/images/team/thanh.png",
  },
  {
    name: "Anh Khong",
    roleKey: "kid",
    image: "/images/team/kid.png",
  },
  {
    name: "Duy Mai",
    roleKey: "duy",
    image: "/images/team/duy-ai.png",
  },
  {
    name: "Leo Le",
    roleKey: "leo",
    image: "/images/team/leo.png",
  },
  {
    name: "Dung Khong",
    roleKey: "dung",
    image: "/images/team/dung-ai.png",
  },
  {
    name: "PhD. Trinh Nguyen",
    roleKey: "trinh",
    image: "/images/team/girl1.png",
  },
  {
    name: "Linh Pham",
    roleKey: "linh",
    image: "/images/team/linh-1.jpg",
  },
  {
    name: "Thuy Nguyen",
    roleKey: "thuy",
    image: "/images/team/thuy.png",
  },
];

const INITIAL_COUNT = 6;

function MemberCard({
  member,
  role,
  index,
}: {
  member: MemberDef;
  role: string;
  index: number;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{
        duration: 0.5,
        delay: (index % INITIAL_COUNT) * 0.06,
        ease: "easeOut",
      }}
      className="group relative overflow-hidden rounded-[20px] bg-white shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_25px_50px_-20px_rgba(0,82,204,0.25)]"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-4">
        <h3 className="text-sm sm:text-[15px] font-semibold text-white leading-snug">
          {member.name}
        </h3>
        <p className="text-[11px] sm:text-xs text-white/70 leading-snug">
          {role}
        </p>
      </div>
    </motion.div>
  );
}

export default function TeamMembersGrid() {
  const t = useTranslations("company.teamMembers");
  const [expanded, setExpanded] = useState(false);
  const visibleMembers = expanded ? rawMembers : rawMembers.slice(0, INITIAL_COUNT);
  const remainingCount = rawMembers.length - INITIAL_COUNT;

  return (
    <div>
      <motion.div
        layout
        className="grid grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7"
      >
        <AnimatePresence initial={false}>
          {visibleMembers.map((member, i) => (
            <MemberCard
              key={member.name}
              member={member}
              role={t(`roles.${member.roleKey}`)}
              index={i}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {rawMembers.length > INITIAL_COUNT && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#0052CC] shadow-sm transition hover:border-[#0052CC] hover:bg-[#0052CC] hover:text-white"
          >
            {expanded
              ? t("showLess")
              : t("showMore", { count: remainingCount })}
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      )}
    </div>
  );
}
