// Failed-lead email alert, sent through Resend (https://resend.com).
//
// Used only when a lead could not be forwarded to LEAD_WEBHOOK_URL. It emails
// the full lead to ALERT_EMAIL so nobody has to dig through the logs to find it.
// Every value comes from environment variables, read here on the server:
//   RESEND_API_KEY    the Resend API key (secret)
//   ALERT_EMAIL       who receives the alert (comma-separated for several)
//   ALERT_FROM_EMAIL  the sender, on a domain verified in Resend
// If any of them is missing, nothing is sent and the log says so. The alert
// never changes what the visitor sees, and it never throws.

const RESEND_URL = "https://api.resend.com/emails";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function sendFailedLeadAlert(reason: string, lead: Record<string, unknown>): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = (process.env.ALERT_EMAIL ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const from = process.env.ALERT_FROM_EMAIL?.trim();
  if (!apiKey || !to.length || !from) {
    const missing = [!apiKey && "RESEND_API_KEY", !to.length && "ALERT_EMAIL", !from && "ALERT_FROM_EMAIL"].filter(Boolean);
    console.warn(`[lead] alert email not sent: ${missing.join(", ")} not set.`);
    return;
  }

  const business = String(lead.business ?? "Website");
  const name = String(lead.name ?? "");
  const json = JSON.stringify(lead, null, 2);
  const text = [
    `A quote request from the ${business} website was NOT delivered to the CRM.`,
    `Reason: ${reason}`,
    "",
    "Contact this person by hand and add them to the CRM. Full lead:",
    "",
    json,
  ].join("\n");
  const html =
    `<p>A quote request from the <strong>${escapeHtml(business)}</strong> website was <strong>not delivered</strong> to the CRM.</p>` +
    `<p>Reason: ${escapeHtml(reason)}</p>` +
    `<p>Contact this person by hand and add them to the CRM. Full lead:</p>` +
    `<pre style="font-family:monospace;white-space:pre-wrap">${escapeHtml(json)}</pre>`;

  const payload: Record<string, unknown> = {
    from,
    to,
    subject: `Lead NOT delivered: ${name || "website quote request"} (${business})`,
    text,
    html,
  };
  if (typeof lead.email === "string" && lead.email.includes("@")) payload.reply_to = lead.email;

  try {
    const res = await fetch(RESEND_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) {
      const detail = (await res.text().catch(() => "")).slice(0, 500);
      console.error(`[lead] alert email FAILED: Resend answered ${res.status}. ${detail}`);
      return;
    }
    console.log("[lead] alert email sent", { to: to.length });
  } catch (err) {
    console.error("[lead] alert email FAILED: Resend unreachable:", String(err));
  }
}
