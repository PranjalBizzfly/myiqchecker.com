/**
 * Master Dashboard connection for this website (no backend, so it lives here, in the page).
 * The key is public by design: every visitor's browser receives it. It is protected by locking it to
 * this site's addresses in Master Dashboard → Surfaces → this product → Install.
 * Paste the md_live_… key below and redeploy. Empty = Master Dashboard is not loaded at all.
 */
export const MD_DASHBOARD_URL = "https://themasterdashboard.com";
export const MD_PUBLIC_KEY = "";
