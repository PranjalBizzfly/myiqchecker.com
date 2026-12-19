import { Briefcase, CalendarHeart, Ghost, Gift, Heart, Hourglass, Infinity as InfinityIcon, Lightbulb, MonitorSmartphone, PartyPopper, Snowflake, Sparkles, Sprout, Sun, Tag, Zap, type LucideIcon } from "lucide-react";
import type { OfferTheme } from "@/content/offers";

export const THEME_ICON: Record<OfferTheme, LucideIcon> = {
  christmas: Snowflake, "black-friday": Tag, cyber: MonitorSmartphone, singles: Sparkles, "new-year": PartyPopper, gift: Gift, "year-end": Hourglass,
  spring: Sprout, love: Heart, summer: Sun, business: Briefcase, anniversary: CalendarHeart, flash: Zap, lifetime: InfinityIcon, productivity: Lightbulb, halloween: Ghost,
};
