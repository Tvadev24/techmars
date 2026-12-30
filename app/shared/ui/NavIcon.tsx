import {
  Atom,
  Bot,
  Briefcase,
  Building2,
  Clapperboard,
  Compass,
  Database,
  Factory,
  FileText,
  Globe,
  GraduationCap,
  HeartPulse,
  Hexagon,
  Landmark,
  Layers,
  Link2,
  Mail,
  PenTool,
  Phone,
  Server,
  ShieldCheck,
  Ship,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
  Triangle,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";

/**
 * Maps the string icon names used in `core/data/navigation.ts` onto Lucide
 * components. Keeping the data layer free of JSX means it stays serialisable
 * and usable from server components.
 */
const ICONS: Record<string, LucideIcon> = {
  smartphone: Smartphone,
  globe: Globe,
  sparkles: Sparkles,
  "pen-tool": PenTool,
  link: Link2,
  server: Server,
  "shield-check": ShieldCheck,
  atom: Atom,
  layers: Layers,
  apple: Smartphone,
  bot: Bot,
  hexagon: Hexagon,
  triangle: Triangle,
  "trending-up": TrendingUp,
  "heart-pulse": HeartPulse,
  landmark: Landmark,
  "graduation-cap": GraduationCap,
  "shopping-bag": ShoppingBag,
  truck: Truck,
  clapperboard: Clapperboard,
  ship: Ship,
  briefcase: Briefcase,
  factory: Factory,
  users: Users,
  mail: Mail,
  compass: Compass,
  "file-text": FileText,
  phone: Phone,
  building: Building2,
  database: Database,
};

export function NavIcon({ name, className }: { name?: string; className?: string }) {
  const Icon = name ? ICONS[name] : undefined;
  if (!Icon) return null;
  return <Icon aria-hidden className={className} strokeWidth={1.6} />;
}
