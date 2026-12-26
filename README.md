# PrimeEntry Consult website

Premium, responsive, accessible website for **PrimeEntry Consult**: independent, non-law-firm research, professional-plan, business-plan and
immigration-related administrative documentation support. Tagline: *Evidence First. Precision Always.*

**Stack:** React 18 · TypeScript · Vite · Tailwind CSS · React Router · Netlify Functions (Node/TypeScript). Free hosting. No paid APIs or database.

## 1. Quick start
```bash
npm install
npm run dev        # http://localhost:5173 (site only; forms need the function, see section 4)
npm run typecheck
npm test           # 17 unit tests (validation + serverless function)
npm run build      # type-check + production build into dist/
npm run preview
```
Node 20+. To test forms locally: `npm i -g netlify-cli`, copy `.env.example` to `.env`, run `netlify dev`.

## 2. Deploy (Netlify free plan)
Push to GitHub, import the repo in Netlify (settings come from `netlify.toml`), add the environment variables below, deploy.
Netlify supplies `URL`, used for canonical links, Open Graph tags and `sitemap.xml`. After adding a custom domain set `VITE_SITE_URL` and redeploy.

## 3. Configuration
| Variable | Where | Purpose |
|---|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | **Server only** | Sends form submissions as email (Gmail: smtp.gmail.com, 465, an app password) |
| `MAIL_TO` | **Server only** | Inbox that receives submissions |
| `ALLOWED_ORIGINS` | Server only, optional | Allowed origins for the form endpoint |
| `VITE_SITE_URL` and `VITE_*` contact links | Public | Override defaults in `src/data/site.ts` |

Never put a secret in a `VITE_` variable: those are shipped to the browser.

## 4. Forms
- **Contact** (`/contact`, with `?topic=law-firm` and `?topic=testimonial` variants) and **Get Started** (`/get-started`, with `?service=<slug>` prefill) post to `/.netlify/functions/submit-form`.
- Success is shown **only after the mail provider accepts the message**. If email is not configured or fails, the visitor sees an honest error and alternative contact options. Nothing is ever simulated.
- Protections: shared client/server validation, honeypot, minimum fill time, per-IP rate limit, size limit, origin check, header-injection-safe email, and rejection of obviously sensitive data (SSN-like numbers, passport numbers, A-numbers, receipt numbers, valid card numbers). Nothing is stored; message contents are never logged.
- The unit tests exercise the function with a stubbed mail sender. **A real delivery test with your SMTP credentials on the live site is still yours to do.**

## 5. Portfolio (Our Work)
29 client-approved documents (655 pages) are published as **image-only, redacted, watermarked pages with EVERY page viewable** in a scrolling reader. There is no PDF and no download control. Names, employers, institutions, cities, contact details, identifiers, logos and photos are concealed (see `tools/redaction/`). A single diagonal "PrimeEntry" watermark is baked into each page.
- Verification: redaction runs on every page; the post-redaction text of every document was re-scanned for names; a random sample of 90 rendered pages was OCR-checked; the leaks found (a street name, a city, an employer, a landlord) were fixed and re-checked.
- Redaction is automated. A final skim of a few documents before launch is still sensible; over-redaction is more likely than a miss.
- A determined visitor can still screenshot a watermarked image. Right-click, drag, selection and print are discouraged, but the real protection is redaction plus watermark.
- Seven approval notices are shown with names, addresses, receipt numbers, barcodes and counsel details covered.

## 6. Content decisions (per the specification)
| Item | Status |
|---|---|
| Review counts | Shown as owner-reported **minimum review counts** (505+ summed category counts, including RFE reviews, which may overlap). Labeled "not unique clients or approvals". |
| Approval rates | **Not published** anywhere, pending a verified methodology. |
| Testimonials | 20 approved: 13 written, 7 left on Fiverr (each with its original screenshot). The first two entries in `src/data/testimonials.ts` are the two shown on the homepage. |
| Case studies | **None published.** The site shows an explanatory empty state until real, approved ones are added to `src/data/caseStudies.ts`. Earlier AI-written drafts are in `docs/case-study-drafts.md`, unverified. |
| Insights | Six general-guidance articles (no regulations, fees, deadlines or statistics), approved earlier. |
| Legal pages | Written to match what the site actually does. Update them if you add analytics, cookies or new providers. |
| Law firm support | Stated as available under attorney direction. No partnership is claimed anywhere. |
| Old URLs | `netlify.toml` permanently redirects the first version's URLs (e.g. `/work-samples`, `/faq`) to the new routes. |
| Brand colors | Navy #101D31, deep blue #1C3048, gold #AB8644, mist #F7F8FA, text #17263A (the specification listed two palettes; the brand-colors list was used). |

## 7. SEO and accessibility
Unique titles and descriptions per page (`src/data/routesMeta.ts`), pre-generated HTML per route, canonical and Open Graph tags, JSON-LD (service, FAQ; no ratings), `sitemap.xml` and `robots.txt` at build. Unknown URLs return a real 404 (the specification suggested a 200 fallback; a true 404 is better for search engines and every valid route is pre-generated).
One H1 per page, skip link, landmarks, keyboard-operable menus, accordions and dialogs with focus management, labeled forms with an error summary, reduced-motion support, AA contrast. axe-core reported zero violations on the pages checked.

## 8. Structure
```
src/ components/ (ui layout home sections forms work) layouts/ pages/ data/ hooks/ lib/ styles/ types/
public/ images/ samples/ notices/ testimonials/
netlify/functions/submit-form.ts   tools/redaction/   tests/   docs/
```

## 9. Verified vs not verified
**Verified:** TypeScript (app and function) compiles; 17 unit tests pass; production build succeeds; 96 route/viewport checks (all routes at 1440, 1024 and 320 px) had no console errors, no horizontal overflow and one H1 each; navigation dropdowns, gallery filters, the 68-page reader, testimonials, forms (including honest failure states) and mobile layout were tested in Chromium; zero axe violations.
**Not verified:** real email delivery, Netlify's redirect rules on the live site, Safari/Firefox/real phones, and a screen-reader pass.
