import React from 'react';
import {
  Anchor,
  Bot,
  BotMessageSquare,
  Boxes,
  Building2,
  Compass,
  Cpu,
  GraduationCap,
  Handshake,
  HeartPulse,
  Landmark,
  Layers,
  MapPinned,
  Newspaper,
  School,
  Sprout,
  Truck,
  UserCheck,
  Users,
  type LucideProps,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  Anchor,
  Bot,
  BotMessageSquare,
  Boxes,
  Building2,
  Compass,
  Cpu,
  GraduationCap,
  Handshake,
  HeartPulse,
  Landmark,
  Layers,
  MapPinned,
  Newspaper,
  School,
  Sprout,
  Truck,
  UserCheck,
  Users,
};

export function ProductIcon({
  name,
  size = 24,
  className = '',
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const IconComponent = ICON_MAP[name] || Layers;
  return <IconComponent size={size} className={className} />;
}
