#!/usr/bin/env node
// Pre-build check of site.config.ts. Errors stop the build; warnings print loudly.
// Runs automatically before `npm run build`, or on demand with `npm run check`.
import { existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const { default: c } = await import(join(ROOT, "site.config.ts"));
const errors = [];
const warnings = [];

const empty = (v) => v === null || v === undefined || (typeof v === "string" && !v.trim()) || (Array.isArray(v) && !v.length);

for (const key of ["businessName", "phoneDisplay", "phoneTel", "city", "state"]) if (empty(c[key])) errors.push(`${key} is required.`);
if (empty(c.serviceAreas)) errors.push("serviceAreas needs at least one city.");
if (!/^\+\d{10,15}$/.test(c.phoneTel)) errors.push(`phoneTel must look like +18015550142 (got "${c.phoneTel}").`);
if (c.url && !/^https:\/\/[^/]+$/.test(c.url)) errors.push(`url must be https://domain.com with no trailing slash (got "${c.url}").`);
if (!c.services.length) errors.push("services needs at least one service.");

// Every referenced image must exist in /images.
const files = [
  c.brand.heroImage, c.ownerPhoto,
  ...c.services.map((s) => s.image),
  ...c.gallery.map((g) => g.file),
].filter((f) => !empty(f));
for (const f of files) if (!existsSync(join(ROOT, "images", f))) errors.push(`Image "${f}" is in site.config.ts but not in /images.`);
for (const g of c.gallery) if (empty(g.alt)) errors.push(`Gallery image "${g.file}" needs alt text.`);
for (const s of c.services) if (empty(s.imageAlt)) errors.push(`Service "${s.name}" needs imageAlt.`);
if (c.brand.logo && !existsSync(join(ROOT, "public", c.brand.logo))) errors.push(`Logo "${c.brand.logo}" is not in /public.`);

// WCAG AA contrast for the brand colors.
function lum(hex) {
  const n = hex.replace("#", "");
  const rgb = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
for (const [name, hex] of [["primaryColor", c.brand.primaryColor], ["accentColor", c.brand.accentColor]])
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) errors.push(`brand.${name} must be a 6-digit hex color like #1F4E79.`);
if (!errors.some((e) => e.startsWith("brand."))) {
  const p = ratio(c.brand.primaryColor, "#ffffff");
  const a = ratio(c.brand.accentColor, "#1b1b1b");
  const ad = ratio(c.brand.accentColor, "#13202d");
  if (p < 4.5) errors.push(`brand.primaryColor ${c.brand.primaryColor} is too light for white button text (contrast ${p.toFixed(2)}:1, needs 4.5:1). Pick a darker shade.`);
  if (a < 4.5) errors.push(`brand.accentColor ${c.brand.accentColor} is too dark for black button text (contrast ${a.toFixed(2)}:1, needs 4.5:1). Pick a lighter shade.`);
  if (ad < 3) errors.push(`brand.accentColor ${c.brand.accentColor} needs to stand out on the dark header and footer (contrast ${ad.toFixed(2)}:1, needs 3:1).`);
}

// Text-message consent: placeholder wording must never reach a visitor, in any mode.
if (/TODO|placeholder|lorem/i.test(c.sms.consentText)) errors.push("sms.consentText contains TODO or placeholder text. Keep TODO notes in code comments only; the string is shown to visitors.");
if (c.flags.smsConsentCheckbox && empty(c.sms.consentText)) errors.push("smsConsentCheckbox is true but sms.consentText is empty. Paste the attorney-approved wording, or turn the checkbox off.");

// Facts that must not appear by accident.
if (c.insured === true) warnings.push("insured is true: the site will say \"Insured\". Only keep this if the owner confirmed it.");

// Launch readiness.
if (!process.env.LEAD_WEBHOOK_URL) {
  warnings.push(
    c.flags.demoMode
      ? "LEAD_WEBHOOK_URL is not set: the demo form will show \"Demo: form submissions are not sent\"."
      : "LEAD_WEBHOOK_URL is not set: THE QUOTE FORM WILL NOT DELIVER LEADS. Visitors will see the call-us fallback message."
  );
}
if (!c.flags.demoMode) {
  if (!c.url) warnings.push("url is empty: canonical URLs will use the Vercel address. Set the client's domain before launch.");
  if (/example\.com$/i.test(c.email)) warnings.push(`email is still a placeholder (${c.email}).`);
  if (/555-01\d\d/.test(c.phoneDisplay)) warnings.push(`phone looks like a placeholder (${c.phoneDisplay}).`);
  warnings.push("Privacy Policy is still the placeholder page until app/privacy-policy/page.tsx is replaced with attorney-approved text.");
}

const bar = "=".repeat(72);
if (warnings.length) console.warn(`\n${bar}\n  SITE CONFIG WARNINGS\n${bar}\n${warnings.map((w) => `  ! ${w}`).join("\n")}\n${bar}\n`);
if (errors.length) {
  console.error(`\n${bar}\n  SITE CONFIG ERRORS (build stopped)\n${bar}\n${errors.map((e) => `  x ${e}`).join("\n")}\n${bar}\n`);
  process.exit(1);
}
console.log(`config ok: ${c.businessName}${c.flags.demoMode ? " (DEMO MODE)" : ""}`);
