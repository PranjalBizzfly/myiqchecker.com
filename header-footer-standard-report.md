# Header and footer standard 1.0.9: report

2026-12-14. **Not final.** Another session edited the same files during this run, so results must be re-checked once only one session is working. Rows marked "measured" were true of the build tested, before the later outside edits.

## Summary

```
Header:        4 fixed · 1 missing
Footer s1:     5 fixed · 2 missing · 1 open
Footer s2:     reordered · 1 missing group · link-by-link check not done
Bottom bar:    rebuilt · 5 links removed
Spelling:      not checked
Not working:   0 broken links (236 header and footer links opened on /contact)
```

## Items

| # | Area | Item | Result | Detail | What to do |
|---|---|---|---|---|---|
| 1 | Header | About, Contact Us, Book A Demo | Fixed | Hidden below 1536px, now shown from 1400px (measured) | None |
| 2 | Header | Order | Moved | Contact Us now sits after Pricing, before Book A Demo | None |
| 3 | Header | Search | Fixed | Icon only, now a 180px box with "Search" and "/" (measured) | None |
| 4 | Header | Sizes | Fixed | Items 36px high; fits 1440px on one line. Below 1400px the menu button is used | None |
| 5 | Header | Brand tagline | Missing | Logo has no tagline under the name | Supply the tagline |
| 6 | Footer s1 | Columns | Fixed | Column ends within 82px (was 353px). Standard asks about 40px | Re-measure and tune |
| 7 | Footer s1 | Text sizes | Fixed | Headings 11px, links 13px on a 21px line | None |
| 8 | Footer s1 | Group buttons | Fixed | "All N Pages" is now "All {section}" | None |
| 9 | Footer | Social icons | Fixed | 44px rounded tiles, standard colours | Supply Facebook, Instagram and YouTube addresses |
| 10 | Footer s1 | Fair Price Guarantee | Moved | Bottom bar to a "Pricing" group in section 1 | None |
| 11 | Footer s1 | Pricing link | Missing | Page exists at /pricing | Add the link |
| 12 | Footer s1 | Landing Page link | Missing | Page exists at /myiqchecker | Add the link |
| 13 | Footer s2 | Group order | Moved | Standard order, 5 level columns | None |
| 14 | Footer s2 | Contact group | Missing | Contact links are under "Support & Contact" | Decide whether to split the group |
| 15 | Footer s2 | Required links | Not checked | 120-link comparison not done | Run the check again |
| 16 | Bottom bar | Layout | Fixed | Cards row centred; copyright, mengo.si and four links on one row | Check row padding: the other session changed it to 26px and 80px (standard is 14px) |
| 17 | Bottom bar | Privacy, Terms and Conditions, API Integration, Sitemap | Fixed | API Integration links to /api-integrations | None |
| 18 | Bottom bar | Cookies, Our Other Products, MyIQChecker Overview, App Integrations, Sign In | Removed | Not part of the bar. Our Other Products stays in the header menu | None |
| 19 | /myiqchecker footer | Layout | Open | It has its own footer, not brought to the standard. Only the credit line and social icons changed | Decide whether to use the main footer there |
| 20 | /myiqchecker footer | Made with | Fixed | "Mango Engine.AI" to "mengo.si" | None |
| 21 | Offers | Christmas dates | Extra | offers.ts now has 1 to 31 Dec 2026, added outside this run | Confirm these dates are approved |

## Tests

- Typecheck, lint on src, build and 9 Salesforge tests passed on the last build made in this run.
- Earlier browser suite: 11 failures. An offers popup now opens over the page and blocks clicks, which accounts for at least the Book A Demo one; the rest were not investigated.
- Not done: spelling check, light theme and 900px visual review, Master Dashboard override paths, second run of the standard.
