import { config } from "@/lib/site";
import { HONEYPOT_FIELD, MIN_SECONDS_TO_SUBMIT, validateLead, type LeadInput } from "@/lib/lead";

// Receives the quote form and forwards it as JSON to LEAD_WEBHOOK_URL
// (for example a GoHighLevel inbound webhook). The URL is read here, on the
// server, and never sent to the browser.
//
// Never lose a lead silently: every failure is written to the server log
// (Vercel > Project > Logs) with the full lead, so it can be recovered by hand.

const str = (v: unknown, max = 4000) => (typeof v === "string" ? v.slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Spam checks. Bots get a normal-looking "ok" so they do not retry, and nothing is sent.
  const trap = str(body[HONEYPOT_FIELD]).trim();
  const startedAt = Number(body.startedAt);
  const elapsed = (Date.now() - startedAt) / 1000;
  if (trap || !Number.isFinite(startedAt) || elapsed < MIN_SECONDS_TO_SUBMIT) {
    // Logged in full, so a real person caught by the timer (rare: very fast autofill) can still be recovered.
    console.warn("[lead] dropped as spam", JSON.stringify({ trap: Boolean(trap), elapsed, name: str(body.name, 200), phone: str(body.phone, 60), email: str(body.email, 250) }));
    return Response.json({ ok: true });
  }

  const input: LeadInput = {
    name: str(body.name, 200),
    phone: str(body.phone, 60),
    email: str(body.email, 250),
    location: str(body.location, 200),
    service: str(body.service, 200),
    details: str(body.details),
    contactMethod: str(body.contactMethod, 20),
    smsConsent: body.smsConsent === true,
    smsConsentText: str(body.smsConsentText, 2000),
  };
  const errors = validateLead(input, config.services.map((s) => s.name));
  if (Object.keys(errors).length) return Response.json({ ok: false, error: "invalid", errors }, { status: 422 });

  const utm: Record<string, string> = {};
  if (body.utm && typeof body.utm === "object") {
    for (const [k, v] of Object.entries(body.utm as Record<string, unknown>)) {
      if (/^utm_[a-z_]{1,30}$/.test(k) && typeof v === "string") utm[k] = v.slice(0, 300);
    }
  }

  const smsBoxShown = config.flags.smsConsentCheckbox;
  const lead = {
    business: config.businessName,
    name: input.name.trim(),
    phone: input.phone.trim(),
    email: input.email.trim(),
    city_or_zip: input.location.trim(),
    service: input.service,
    project_details: input.details.trim(),
    preferred_contact: input.contactMethod || "call",
    // Text-message consent: only when the box is shown. The exact wording shown travels with the lead.
    sms_consent: smsBoxShown ? input.smsConsent : null,
    sms_consent_text: smsBoxShown ? config.sms.consentText : "",
    page_url: str(body.pageUrl, 1000),
    submitted_at: new Date().toISOString(),
    ...utm,
    source: "website",
    demo: config.flags.demoMode,
  };

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    console.error("[lead] NOT DELIVERED: LEAD_WEBHOOK_URL is not set. Lead:", JSON.stringify(lead));
    return Response.json({ ok: false, error: config.flags.demoMode ? "demo_not_sent" : "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`[lead] NOT DELIVERED: webhook answered ${res.status}. Lead:`, JSON.stringify(lead));
      return Response.json({ ok: false, error: "webhook_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("[lead] NOT DELIVERED: webhook unreachable:", String(err), "Lead:", JSON.stringify(lead));
    return Response.json({ ok: false, error: "webhook_failed" }, { status: 502 });
  }

  console.log("[lead] delivered", { service: lead.service, page: lead.page_url });
  return Response.json({ ok: true });
}
