# Master Dashboard decisions

## add-help-and-products 1.0.3 (2026-12-04)

- **Project name:** `myiqchecker.com.qa1234.com`, the Master Dashboard product that matches this site (myiqchecker.com).
- **Website only, not an app with a backend.** The only server code is `src/app/api/contact/route.ts`, which checks the contact form and passes leads on to Salesforge. The site has no database, no user accounts and no super-admin area, so the guide's settings record, `md-config` and `md-settings` routes, Master Dashboard settings page and signed-in user handover cannot apply. HP-02 to HP-06 are recorded as `na`.
- **Where the key lives:** the guide puts a website's key in the script tag itself. The real key isn't known yet, so it goes in `src/lib/md-config.ts` as `MD_PUBLIC_KEY`. The tag is only drawn when that value is set, because an empty key would load a broken script. No environment variable is used.
- **Our Other Products:** visitors don't sign in here, so the page `/our-other-products` sits in the normal site layout. It is linked from the header's Resources → About menu and from the footer's bottom bar.
- **Legal pages:** Privacy (`privacy`), Terms (`terms`) and Refund (`refund`) take their text from Master Dashboard when it has a page with that slug, and otherwise keep the site's own text. Extra pages that exist only in Master Dashboard open at `/legal-page/<slug>`.
- **Design:** colours come from `src/app/globals.css` (`:root` for light, `[data-theme="dark"]` for dark). `radius` is left out because the site has no single radius value; buttons are fully rounded and cards use a 16px radius.
