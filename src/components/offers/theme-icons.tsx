import { Briefcase, Cake, CalendarCheck, Egg, Flower2, Ghost, Gift, Heart, Hourglass, Infinity as Lifetime, KeyRound, Landmark, Laptop, ListChecks, Package, Rocket, ShoppingBag, Sun, Ticket, Zap, type LucideIcon } from "lucide-react";
import type { OfferTheme } from "@/content/offers";

export const THEME_ICON: Record<OfferTheme, LucideIcon> = {
  christmas: Gift, "boxing-day": Package, "year-end": Hourglass, "new-year": CalendarCheck, love: Heart, easter: Egg,
  "black-friday": ShoppingBag, cyber: Laptop, singles: Ticket, halloween: Ghost, spring: Flower2, summer: Sun, business: Briefcase, startup: Rocket,
  productivity: ListChecks, anniversary: Cake, founders: Landmark, flash: Zap, lifetime: Lifetime, secret: KeyRound,
};
