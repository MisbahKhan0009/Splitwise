import {
  Plane,
  Home,
  Utensils,
  Mountain,
  Music,
  Palmtree,
  GraduationCap,
  Briefcase,
  Gamepad2,
  PawPrint,
  Users,
} from "lucide-react";
import type { LucideProps } from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  plane: Plane,
  home: Home,
  utensils: Utensils,
  "mountain-snow": Mountain,
  music: Music,
  palmtree: Palmtree,
  "graduation-cap": GraduationCap,
  briefcase: Briefcase,
  "gamepad-2": Gamepad2,
  "paw-print": PawPrint,
};

export const GROUP_ICONS = Object.keys(ICON_MAP);

export function GroupIcon({
  icon,
  className = "w-5 h-5",
  ...props
}: { icon: string; className?: string } & Omit<LucideProps, "ref">) {
  const Icon = ICON_MAP[icon] ?? Users;
  return <Icon className={className} {...props} />;
}
