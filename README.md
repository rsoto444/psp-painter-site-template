# PSP Painter Site Template

A lead-capture website for residential painting contractors, included in the Provo SEO Pros Foundation Plan. Its one job is to turn a visitor into an inquiry: quote form, tap-to-call and (optionally) chat.

Every client site is a copy of this repo with two things changed: `site.config.ts` and the `/images` folder. To make a new client site, follow [NEW_CLIENT.md](NEW_CLIENT.md). To hand a site to a departing client, follow [HANDOVER.md](HANDOVER.md).

## What is in it

- **Next.js 16** (App Router, TypeScript), the same way of building as the Soto Growth Systems site. Every page is static HTML generated at build time.
- **Plain CSS** in `app/globals.css`. Brand colors come from the config.
- **One server route**, `app/api/lead/route.ts`, which receives the quote form and forwards it as JSON to the `LEAD_WEBHOOK_URL` environment variable. The webhook URL never reaches the browser. Failed deliveries are written to the Vercel logs with the full lead and, when `RESEND_API_KEY`, `ALERT_EMAIL` and `ALERT_FROM_EMAIL` are set, emailed to `ALERT_EMAIL` through Resend (`lib/alert.ts`).
- **Pages:** Home, Interior Painting, Exterior Painting, Cabinet Painting (only when `showCabinetPage` is on), Gallery, About, Contact, Thank You, Privacy Policy (placeholder), 404.
- **SEO basics:** a title and description per page built from the config, canonical URLs, `sitemap.xml`, `robots.txt`, `HousePainter` structured data with only the facts in the config (no ratings or reviews), Open Graph and Twitter tags.
- **Demo mode:** a banner on every page, `noindex, nofollow`, and a `robots.txt` that blocks everything.

## Run it locally

You need Node.js 22.18 or newer.

```bash
npm install
cp .env.example .env.local   # optional: add a test LEAD_WEBHOOK_URL
npm run dev                  # http://localhost:3000
```

Other commands:

- `npm run build` checks the config (colors, images, required fields, launch warnings) and builds the site.
- `npm run check` runs only the config check.
- `npm run images` resizes everything in `/images` into WebP files in `public/img/` (runs automatically before dev and build).
- `npm run handover` builds the zip for a departing client (see HANDOVER.md).

## Where things live

- `site.config.ts`: every business fact, page copy, colors, integrations and flags. The only file you edit per client.
- `images/`: the client's photos. Referenced by file name from the config.
- `public/logo.svg`: the logo (path set in the config).
- `app/`: pages and layout. Do not change per client.
- `app/_components/`: header, footer, quote form, reviews block and the rest.
- `lib/`: config helpers, SEO and structured data, form validation.
- `scripts/`: image resizing, config check, handover, and the demo image generator.

## Rules built into the template

- An optional config value left empty (`""`, `null` or `[]`) removes its element. Nothing on the site invents a fact.
- No testimonial carousel. The Reviews block only links out to Google.
- No pop-ups, countdown timers or fake urgency.
- Third-party scripts load only when their ID is set in the config: the GoHighLevel chat widget (loads at browser idle time) and Google Analytics 4.
