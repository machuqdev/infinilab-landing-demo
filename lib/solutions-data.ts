import {
  Sparkles,
  Blocks,
  Globe,
  Gamepad2,
  Smartphone,
  Users,
  Briefcase,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

// Canonical list of the 6 core services. Update here once — Header nav,
// the homepage solutions grid, and the /solutions page all read from this
// single source instead of maintaining separate copies.
//
// Title/description text lives in messages/{locale}/solutions.json under
// `items.<id>` and is resolved via useSolutions() below, keyed by `id`.
export interface SolutionMeta {
  id: string;
  icon: LucideIcon;
  href: string;
}

export interface SolutionEntry extends SolutionMeta {
  title: string;
  description: string;
}

export const solutionsMeta: SolutionMeta[] = [
  { id: "aiAutomation", icon: Sparkles, href: "/solutions/ai-automation" },
  { id: "blockchain", icon: Blocks, href: "/solutions/blockchain" },
  { id: "webApp", icon: Globe, href: "/solutions/web-app" },
  { id: "hrm", icon: Briefcase, href: "/hrm" },
  { id: "gameDevelopment", icon: Gamepad2, href: "/solutions/game-development" },
  { id: "mobileApp", icon: Smartphone, href: "/solutions/mobile-app" },
  { id: "startupHub", icon: Users, href: "/solutions/startup-hub" },
];

/**
 * Client-side hook returning the 6 core services with translated
 * title/description for the current locale. Use inside client components.
 */
export function useSolutions(): SolutionEntry[] {
  const t = useTranslations("solutions.items");
  return solutionsMeta.map((item) => ({
    ...item,
    title: t(`${item.id}.title`),
    description: t(`${item.id}.description`),
  }));
}
