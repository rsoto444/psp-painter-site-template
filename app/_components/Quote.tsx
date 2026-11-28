import QuoteForm from "./QuoteForm";
import { config, demoFormNotice } from "@/lib/site";

// Server wrapper: hands the form only what the browser needs. No webhook URL.
// The text-message checkbox only renders with real wording: never empty, never a TODO placeholder
// (scripts/check-config.mjs also stops the build in that case).
const smsText = config.sms.consentText.trim();
const showSms = config.flags.smsConsentCheckbox && smsText.length > 0 && !/TODO|placeholder|lorem/i.test(smsText);
export default function Quote({ defaultService, heading, headingLevel }: { defaultService?: string; heading?: string; headingLevel?: 2 | 3 }) {
  return (
    <QuoteForm
      services={config.services.map((s) => s.name)}
      defaultService={defaultService}
      phoneDisplay={config.phoneDisplay}
      phoneTel={config.phoneTel}
      smsConsent={{ show: showSms, text: smsText }}
      demoNotice={demoFormNotice}
      heading={heading}
      headingLevel={headingLevel}
    />
  );
}
