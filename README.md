# Secure Homes NI website

Marketing website for a home security installer (CCTV and intruder alarms), built with Astro, Tailwind CSS v4 and TypeScript, and deployed as a static site on Cloudflare Pages. The quote form is handled by a Cloudflare Pages Function with Turnstile spam protection.

> **Placeholders:** every business detail, figure and piece of copy that still needs confirming is marked. Run `npm run placeholders` for the full list. See [Before launch](#before-launch).

---

## Quick start

Requires **Node.js 22.12 or later** (Astro 6).

```bash
npm install
cp .env.example .env      # optional: public build-time settings
npm run dev               # http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server with hot reload. Placeholders get a dashed orange outline. |
| `npm run build` | Builds the static site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder |
| `npm run check` | Type-checks Astro components and TypeScript |
| `npm run pages:dev` | Runs the built site **with the form function** locally via Wrangler (run `npm run build` first) |
| `npm run placeholders` | Lists every remaining placeholder |

### Testing the form locally

`npm run dev` does not run Cloudflare Functions, so form submissions there will fail. To test the full flow:

```bash
cp .dev.vars.example .dev.vars   # uses Cloudflare's always-pass Turnstile test keys
npm run build
npm run pages:dev                # http://localhost:8788
```

With `DEV_MODE=true` and no Resend key, submissions are printed to the terminal instead of emailed.

---

## Project structure

```
├── functions/api/quote.ts      Form handler (Cloudflare Pages Function)
├── public/                     Copied as-is: favicon, OG image, _headers
├── scripts/find-placeholders.mjs
└── src/
    ├── config/site.ts          ★ Business details, navigation, CTA label
    ├── styles/global.css       ★ Design tokens + shared component styles
    ├── content/                ★ Markdown content collections
    │   ├── services/           One file per service page
    │   └── locations/          One file per area page
    ├── content.config.ts       Collection schemas (frontmatter fields)
    ├── data/faqs.ts            ★ FAQs (shown on the contact page)
    ├── assets/work/            ★ Photos (optimised at build time)
    ├── components/
    │   ├── home/               Homepage sections (Hero, Services, Bundle, Process, Areas) and Faq
    │   ├── forms/QuoteForm.astro
    │   ├── ui/                 Icon, Placeholder
    │   └── Header, Footer, MobileCallBar, PageHeader, CtaPanel, QuoteSection, SEO, Logo
    ├── layouts/BaseLayout.astro  <head>, skip link, header, footer, structured data
    ├── lib/schema.ts           JSON-LD builders (LocalBusiness, Service, Breadcrumb)
    └── pages/                  Routes (file name = URL)
```

★ = the files you'll edit most.

### Pages

| URL | Source |
| --- | --- |
| `/` | `pages/index.astro` |
| `/home-security/`, `/home-security/cctv/` … | `pages/home-security/` + `content/services/*.md` (old `/services/` links redirect via `public/_redirects`) |
| `/areas/`, `/areas/belfast/` … | `pages/areas/` + `content/locations/*.md` |
| `/about/`, `/contact/`, `/privacy-policy/`, `/accessibility-statement/` | `pages/*.astro` |
| `/thank-you/` (noindex), `/404` | Form confirmation without JavaScript; not-found page |
| `/robots.txt`, `/sitemap-index.xml` | Generated at build |

---

## Editing content

### Business details
Everything in **`src/config/site.ts`**: name, phone, email, address, hours, areas, SSAIB number, trading name, review rating, promises ("what makes us different"), navigation. It feeds the header, footer, structured data and page copy.

**Name, address and phone must match your Google Business Profile exactly.**

### Adding a service or area
Copy an existing Markdown file in the matching `src/content/` folder and change the frontmatter and text. The file name becomes the URL (`cctv-for-flats.md` → `/home-security/cctv-for-flats/`; the `/home-security` part is `servicesBase` in `src/config/site.ts`). Required fields are defined and validated in `src/content.config.ts`; the build fails with a clear message if one is missing.

- **Services:** `featured: true` gives a service a full row on the homepage. `order` sets the order everywhere.
- **Locations:** a town in `site.areas` links to its page automatically when the location file's `name` matches. Write genuinely local copy for each; thin, near-identical location pages can hurt rankings.
- Remove `placeholder: true` once real copy is in.

### Bundle builder
The homepage "Build your security bundle" section lets customers choose how many cameras, alarm sensors and lights they need, and shows their bundle discount (no prices). Set the discount percentages, starting numbers and limits in `bundle` in `src/config/site.ts`; the rules that combine them are in `src/lib/bundle.ts`. The button sends their choices to the call-back form on the contact page, which pre-fills the message.

### Service pages
Each file in `src/content/services/` builds a page at `/home-security/<file-name>/` with: hero (photo, three points), what's included (key facts, included items and a short note), our services, the system demo, locations, FAQs and the final call to action. Everything is set in the file's frontmatter: `heroImage`, `heroImageAlt`, `heroPoints`, `overview` (`facts`, `included`, `note`) and `faqs`.

### Christmas effects
The homepage hero shows gentle snowfall and a Secure Homes NI sleigh (drawn in `components/home/Christmas.astro`) between the dates in `christmas` in `src/config/site.ts` (15 November to 6 January by default). It turns itself on and off each year with no rebuild. It never runs for visitors who have reduced motion switched on, and has a pause button. Set `show: false` to remove it.

### FAQs
`src/data/faqs.ts`. Answers can include links. They appear on the contact page.

### Photos
Replace the files in `src/assets/work/` (keep the names, or update the imports in `components/home/Hero.astro`, `components/home/Services.astro` and `pages/about.astro`; service page photos are set in each service's frontmatter). The security lighting illustration's editable source is `design/security-lighting.svg`. The hero photo (`hero.jpg`) should be wide, at least 2400px, with a fairly plain left side where the text sits. Astro's `<Image />` resizes and converts them to modern formats at build time. Upload large originals (at least 1600px wide).

Write alt text that describes what the photo shows. **Never publish photos showing house numbers, street names, number plates, or where a camera can't see.**

### Navigation
Top-level links are `nav` in `src/config/site.ts`. The Services and Areas drop-downs fill themselves from `src/content/services/` and `src/content/locations/`, so new pages appear in the menu automatically.

### Google reviews and the operator line
The rating, review count and Google profile link are `reviews` in `src/config/site.ts`. Every review mention links there, with the line "Secure Homes NI is operated by Unified Integrated Systems" (from `operator`). Keep the rating and count in step with the Google profile.

### Hikvision and Pyronix logos
Put the official logo files (from the manufacturers, e.g. their installer portals) in `public/brands/`, then set `logo` for each brand in `brands` in `src/config/site.ts`, e.g. `'/brands/hikvision.svg'`. Until then the names show as text. The brands aren't currently shown as logos anywhere; they're mentioned in the service copy (e.g. "We’re Hikvision specialists" under What's included on the CCTV page).

### Service pages
Built from `src/content/services/*.md` and targeted at Northern Ireland as a whole (the location pages target individual towns). Order: breadcrumb bar, hero (Google rating at the bottom), a strip under the hero with the SSAIB logo, free survey, fixed quote and guarantee, services (new installations, repairs, upgrades, servicing, takeovers, each linking to the call-back form with the right interest ticked), what's included in a new installation, `coverage` if set, system demo, `comparison` if set (the CCTV page has both), our process, FAQs, locations, related services and the final call to action. The sections between the hero and the final call to action alternate paper and white backgrounds (`.alternate-sections` in `global.css`). Keep the `comparison` rows accurate and fair, and have them reviewed before launch.

### Location pages
- `/areas/<town>/` targets "security company in <town>": services in the town, local copy (the Markdown body of `src/content/locations/<town>.md`), why choose us, our process and the areas map.
- `/areas/<town>/cctv/` and `/areas/<town>/intruder-alarms/` ("CCTV installation in <town>") are built for every location, from the services listed in `locationServices` in `src/config/site.ts`. Security lighting and repairs have no location pages and link to the main service page instead.
- Write local copy for each of these under `services` in the location's file, e.g. `services: { cctv: { intro: "…" } }`. Until you do, a template sentence is shown (flagged as a placeholder). Near-identical pages can harm rankings, so make each one genuinely local.
- Location pages show recent police-recorded crime near each town (`src/lib/crime.ts`), fetched from data.police.uk (PSNI data, Open Government Licence) every time the site builds, so redeploy to refresh it. If the police API is down the section is left out and the build carries on. Set `SKIP_CRIME_DATA=1` to skip it (e.g. offline). Town centre points are in `src/data/geo.ts`.
- Location pages show a customer review (`reviews.featured` in `src/config/site.ts`). For now it's a review of Unified Integrated Systems, labelled as such; swap in a local Secure Homes NI review when you have one and set `forOperator: false`.
- On the CCTV and alarm service pages, the town list links to that service's page for each town.

### Areas map
The map in "Areas we cover" is drawn from `src/data/geo.ts`: the whole of Northern Ireland inside a dashed circle, with a marker for every town in `site.areas` and labels for the five set in `components/AreasMap.astro`. To put a new town on it, add it to `site.areas` and its longitude and latitude to `towns`.

### SSAIB logo
`public/ssaib-certified.svg`, shown through `components/SsaibLogo.astro`. The mark is white, so use it on navy only.

### Logo
The logo is recreated in the brand colours from the client's original. `src/assets/logo/secure-homes-ni-logo.svg` (navy and emerald, for light backgrounds) and `secure-homes-ni-logo-white.svg` (white and light green, for navy) are inlined by `components/Logo.astro`. Transparent PNGs and the generator script are in `design/logo/`. The favicon (`public/favicon.svg`) and sharing image (`public/og-default.png`) use the same mark.

---

## Design tokens

All in **`src/styles/global.css`** inside `@theme`. Tailwind turns each token into utilities (e.g. `--color-navy` → `bg-navy`, `text-navy`).

| Token | Value | Use |
| --- | --- | --- |
| `navy` | #142638 | Header, hero, footer, headings |
| `emerald` | #16835D | Brand accent and button fills (white text on it 4.7:1) |
| `emerald-ink` | #126E4B | Links and small green text (5.8:1) |
| `emerald-soft` | #6FD9AA | Green text and icons on navy (8.9:1) |
| `paper` | #F5F6F2 | Page background |
| `white` | #FFFFFF | Cards and panels |
| `mint` | #E6F3EC | Quiet section backgrounds |
| `ink` | #263238 | Body text (charcoal) |
| `muted` | #4F5B62 | Secondary text (6.4:1) |
| `line` / `line-strong` | #DDE0DA / #7A858C | Dividers / form borders (3.5:1) |
| `error` | #B42318 | Error text and borders |

The previous navy and teal palette is saved on the `palette-navy-teal` branch, with its values and how to switch back in `design/palettes.md`.

- **Type:** Schibsted Grotesk (variable), self-hosted via `@fontsource-variable/schibsted-grotesk`, so no requests go to Google. Scale: `text-xs` → `text-display`.
- **Spacing:** `py-section` for vertical section rhythm, `.wrap` for the page container and gutters.
- **Shape:** `rounded-sm` for buttons and inputs, `rounded-md` for panels.
- **Component classes** (`.btn`, `.btn-primary`, `.link`, `.field-*`, `.faq-item`, `.prose-content`) live in the `@layer components` block of the same file.

Change a token once and it updates site-wide. If you change a colour, re-check contrast (WebAIM's contrast checker is quick).

---

## Deploying to Cloudflare Pages

1. Push the repository to GitHub.
2. In Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**, and pick the repo.
3. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. **Settings → Variables and secrets** (Production, and Preview if wanted):

   | Name | Type | Value |
   | --- | --- | --- |
   | `NODE_VERSION` | Text | `22` |
   | `SITE_URL` | Text | `https://www.yourdomain.co.uk` |
   | `PUBLIC_TURNSTILE_SITE_KEY` | Text | from Cloudflare Turnstile |
   | `TURNSTILE_SECRET_KEY` | Secret | from Cloudflare Turnstile |
   | `RESEND_API_KEY` | Secret | from resend.com |
   | `QUOTE_TO_EMAIL` | Text | where enquiries go |
   | `QUOTE_FROM_EMAIL` | Text | e.g. `Website <website@yourdomain.co.uk>` (domain verified in Resend) |

5. **Turnstile:** Cloudflare dashboard → Turnstile → Add widget, hostname = your domain, mode **Managed** (non-interactive for most people, no puzzles).
6. **Analytics:** in the Pages project, enable **Web Analytics**. It needs no code and no cookies, so no consent banner. (Alternatively, put a token in `site.analytics.cloudflareToken`.)
7. Add your custom domain under **Custom domains**.
8. Submit `https://yourdomain/sitemap-index.xml` in Google Search Console.

Every push to the main branch deploys automatically; other branches get preview URLs.

> Prefer a different email provider? Only `sendEmail()` in `functions/api/quote.ts` needs changing.

---

## Accessibility and quality checks

Built to WCAG 2.2 AA: semantic landmarks, one `h1` per page, `lang="en-GB"`, skip link, visible focus styles, focus kept clear of the sticky header and mobile call bar, keyboard-operable mobile menu with `aria-expanded`, native `<details>` FAQs, visible labels with GOV.UK-style error summary and inline errors, correct `autocomplete`, 44px tap targets, `prefers-reduced-motion` respected, no autoplay.

Before launch, and after big changes:

- [ ] Lighthouse (Chrome DevTools) on mobile: 90+ in every category
- [ ] axe DevTools: no violations
- [ ] Keyboard only: Tab through every page, open/close the menu, submit the form with errors
- [ ] Screen reader: VoiceOver (macOS/iOS) and NVDA (Windows), including the form
- [ ] Zoom to 200% and 400%; resize to 320px wide with no horizontal scrolling
- [ ] Validate structured data with Google's Rich Results Test

---

## Before launch

- [ ] Run `npm run placeholders` and clear everything it lists
- [ ] Business details in `src/config/site.ts` match Google Business Profile exactly
- [ ] Real SSAIB number and a direct link to your SSAIB directory entry
- [ ] Real review rating, count and link (never estimate these)
- [ ] Real photos with accurate alt text, checked for anything that identifies a home
- [x] Real logo, favicon and OG image
- [ ] Unique local copy for each location page
- [ ] Privacy policy reviewed and retention periods confirmed
- [ ] Accessibility statement updated with test date and any known issues
- [ ] Production Turnstile and Resend keys set; a real test enquiry received
- [ ] Remove the `<!-- PLACEHOLDER -->` HTML comments from Markdown files

## Possible next steps

- Add a Content Security Policy to `public/_headers` (allow `challenges.cloudflare.com` for Turnstile and `static.cloudflareinsights.com` if using the analytics script).
- Add individual reviews/testimonials once you have permission to quote customers.
