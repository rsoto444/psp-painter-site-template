// Helpers derived from site.config.ts. Pages import from here, never hardcode facts.
import config from "../site.config";
import type { DayCode, HoursRow, Service } from "./types";

export { config };

/** True when an optional value is set. Empty strings, null and [] count as "not set". */
export function has(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

/** Production URL: config.url, else Vercel's production URL, else localhost. No trailing slash. */
export const siteUrl: string = (
  config.url ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000"
).replace(/\/$/, "");

export const cityState = `${config.city}, ${config.state}`;

/** Services that get their own page, respecting showCabinetPage. */
export const servicePages: Service[] = config.services.filter(
  (s) => s.hasPage && (s.slug !== "cabinet-painting" || config.flags.showCabinetPage),
);

/** Services shown as cards: every service, but a cabinet card only when its page is on. */
export const serviceCards: Service[] = config.services.filter(
  (s) => s.slug !== "cabinet-painting" || config.flags.showCabinetPage,
);

export function serviceBySlug(slug: string): Service | undefined {
  return servicePages.find((s) => s.slug === slug);
}

export function serviceHref(s: Service): string | null {
  return servicePages.includes(s) ? `/${s.slug}` : null;
}

const DAY_NAMES: Record<DayCode, string> = {
  Mo: "Mon", Tu: "Tue", We: "Wed", Th: "Thu", Fr: "Fri", Sa: "Sat", Su: "Sun",
};
const SCHEMA_DAYS: Record<DayCode, string> = {
  Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday",
};

function to12h(t: string): string {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m ? `${hour}:${String(m).padStart(2, "0")}${suffix}` : `${hour}${suffix}`;
}

function dayRange(days: DayCode[]): string {
  if (days.length > 2) return `${DAY_NAMES[days[0]]} to ${DAY_NAMES[days[days.length - 1]]}`;
  return days.map((d) => DAY_NAMES[d]).join(" and ");
}

/** "Mon to Fri, 8am to 5pm" lines. Empty when hours are not set. */
export function hoursLines(hours: HoursRow[] = config.hours): string[] {
  return hours.map((h) => `${dayRange(h.days)}, ${to12h(h.opens)} to ${to12h(h.closes)}`);
}

export function hoursSchema(hours: HoursRow[] = config.hours) {
  return hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days.map((d) => SCHEMA_DAYS[d]),
    opens: h.opens,
    closes: h.closes,
  }));
}

/** "Provo, Orem, Lehi and Spanish Fork" */
export function listWords(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** Facts line for the About page and footer: only values that exist. */
export function trustFacts(): string[] {
  const facts: string[] = [];
  if (has(config.licenseNumber)) facts.push(`License #${config.licenseNumber}`);
  if (config.insured === true) facts.push("Insured");
  if (config.yearFounded) facts.push(`Serving ${config.city} since ${config.yearFounded}`);
  return facts;
}

export const webhookConfigured = has(process.env.LEAD_WEBHOOK_URL);

/** Demo mode with no webhook: the form shows a "not sent" notice. */
export const demoFormNotice = config.flags.demoMode && !webhookConfigured;

/** Business name for the end of a sentence: "Demo Ridge Painting Co." never gets a second period. */
export const nameAtEnd = config.businessName.replace(/\.$/, "");
