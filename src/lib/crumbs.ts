import type { Crumb } from "@/components/ui";
import { parentsOf } from "./trail";

/** A page's breadcrumb: the menu and group of its address, then the page itself. */
export const trail = (path: string, label: string): Crumb[] => [...parentsOf(path).map(({ label, href }) => ({ label, href })), { label }];
