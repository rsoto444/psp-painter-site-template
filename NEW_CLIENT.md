# New client site checklist

How to create a client site from this template. Target: under an hour of editing once you have the client's facts and photos.

**Before you start, collect from the client:** business name, phone, email, city, state, service-area cities, hours, logo, 6 to 12 job photos, brand colors, and (only if true and confirmed) street address, license number, insured status, year founded, owner name, bio and photo, Google Business Profile link, Google review links. Also the GoHighLevel inbound webhook URL for their sub-account.

## 1. Copy the template (2 minutes)

1. On GitHub, open `rsoto444/psp-painter-site-template` and click **Use this template > Create a new repository** (or create an empty repo and push a copy).
2. Name it after the client, for example `psp-site-smith-painting`. Keep it private.
3. Clone it to your computer and run `npm install`.

## 2. Edit the config (20 to 30 minutes)

Open `site.config.ts` and change every value. Work top to bottom.

- **Business basics:** name, phone (both formats), email, city, state, service areas, hours.
- **url:** leave `""` until the domain is connected, then set `https://clientdomain.com`.
- **Optional facts:** fill only what the client confirmed. Leave the rest empty and they disappear. Never set `insured: true` without confirmation.
- **copy:** rewrite the headline (keep service and city in it), subhead, short and long about text, and the thank-you message. No claims the client cannot back up.
- **services:** edit names, descriptions, included lists and process steps. Set `hasPage: false` on extras that should only appear as a card.
- **gallery:** one line per photo with real alt text describing what the photo shows.
- **brand:** primary and accent colors, logo path, hero photo. `npm run check` tells you if a color fails contrast.
- **integrations:** chat widget ID and GA4 ID only if the client uses them.
- **sms.consentText:** paste the attorney-approved wording. If you do not have it, set `smsConsentCheckbox: false`.
- **flags:** set `demoMode: false`. Set `showCabinetPage` to match what they offer.

## 3. Replace images (10 minutes)

1. Delete the demo images in `/images` and the demo logo in `/public`.
2. Add the client's photos (JPG or PNG, at least 1600 pixels wide if possible) and logo.
3. Make sure every file name in the config matches a file in `/images`.
4. Update `IMAGE_SOURCES.md` with one line per image.

## 4. Check locally (5 minutes)

1. Run `npm run check`. Fix every error. Read every warning.
2. Run `npm run dev` and click through every page on a phone-sized window.
3. Confirm no demo text is left: search the project for "Demo Ridge", "555-01" and "example.com".

## 5. Replace the privacy policy

Replace the placeholder body in `app/privacy-policy/page.tsx` with attorney-approved text. Do not launch with the placeholder.

## 6. Create the Vercel project (5 minutes)

1. Push the repo to GitHub.
2. In Vercel, switch to the **Soto Growth Systems** team, click **Add New > Project**, and import the client's repo. Framework: Next.js, settings left as detected.
3. Under **Environment Variables**, add `LEAD_WEBHOOK_URL` with the client's GoHighLevel inbound webhook URL for Production and Preview.
   Then add the failed-lead alert variables (see `.env.example`), so a lead that cannot reach GoHighLevel is emailed to a person:
   - `RESEND_API_KEY`: the agency's Resend API key with sending access. One key can serve every client site.
   - `ALERT_EMAIL`: who gets the alert, for example the account manager. Separate several addresses with commas.
   - `ALERT_FROM_EMAIL`: a sender on a domain verified in Resend, for example `Website Alerts <alerts@yourdomain.com>`.
   If any of the three is missing, no alert is sent and the Vercel log says which one. The `[lead] NOT DELIVERED` log line is written either way.
4. Deploy. If you added the variable after the first deploy, redeploy so the pages pick it up.
5. Open **Settings > Deployment Protection**. New projects in this team default to protecting everything except custom domains, which hides the `.vercel.app` address behind a Vercel login. Until the client's domain is connected, set Vercel Authentication to **Standard Protection** so the production address is public.

## 7. Connect the client's domain (10 minutes plus DNS time)

The domain must be registered in the client's own name, at their own registrar account.

1. In the Vercel project, open **Settings > Domains** and add `clientdomain.com` and `www.clientdomain.com`. Set one to redirect to the other.
2. Vercel shows the DNS records to add. Have the client (or you, with their login) add them at their registrar.
3. Wait for Vercel to show the domain as valid with an SSL certificate.
4. Set `url` in `site.config.ts` to the final domain, commit and push.

## 8. Test the form end to end (5 minutes)

1. On the live site, send a test lead from the Contact page with your own phone number and "TEST" in the details.
2. Confirm it arrives in the client's GoHighLevel sub-account with every field, the page URL and any UTM tags (try adding `?utm_source=test` to the URL).
3. Confirm the Thank You page shows.
4. Delete the test contact in GoHighLevel.
5. If it did not arrive: open Vercel > Project > Logs and search for `[lead]`. The log line says why and holds the full lead.

## 9. Final checks (5 minutes)

1. Run Lighthouse (Chrome DevTools > Lighthouse > Mobile) on Home and Contact. Aim for 90 or higher on all four scores. Save the numbers in the client record.
2. Check `https://clientdomain.com/robots.txt` allows crawling and lists the sitemap.
3. Paste the home page URL into Google's Rich Results Test and confirm the `HousePainter` data has no errors.
4. Tab through the quote form with the keyboard only and send it.
5. Submit the sitemap in the client's Google Search Console.
