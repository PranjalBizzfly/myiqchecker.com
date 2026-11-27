import type { ContentPage } from "../types";

/**
 * A company / business / ecosystem page from the master site architecture.
 * Same shape as an article page, but addressed by its full path instead of a section slug.
 */
export type CorpPage = Omit<ContentPage, "slug"> & {
  /** Full URL path, e.g. "/about/our-story", "/products", "/ecosystem/account", "/deals/black-friday" */
  path: string;
  /** Short label used in the header, footer and site map, e.g. "Our Story" */
  navLabel: string;
};
