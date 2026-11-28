import QuoteForm from "./QuoteForm";
import { config, demoFormNotice } from "@/lib/site";

// Server wrapper: hands the form only what the browser needs. No webhook URL.
export default function Quote({ defaultService, heading, headingLevel }: { defaultService?: string; heading?: string; headingLevel?: 2 | 3 }) {
  return (
    <QuoteForm
      services={config.services.map((s) => s.name)}
      defaultService={defaultService}
      phoneDisplay={config.phoneDisplay}
      phoneTel={config.phoneTel}
      smsConsent={{ show: config.flags.smsConsentCheckbox, text: config.sms.consentText }}
      demoNotice={demoFormNotice}
      heading={heading}
      headingLevel={headingLevel}
    />
  );
}
