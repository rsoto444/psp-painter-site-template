import { nameAtEnd, config, has } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `Privacy Policy | ${config.businessName}`,
  description: `Privacy policy for ${nameAtEnd}.`,
  path: "/privacy-policy",
});

// PLACEHOLDER. Replace the whole body below with attorney-approved text before launch.
export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="container narrow prose">
        <h1>Privacy Policy</h1>
        <p className="notice notice-error">
          <strong>TO BE REPLACED WITH ATTORNEY-APPROVED TEXT.</strong> This page is a placeholder and is not a legal privacy policy.
        </p>
        <h2>Information we collect</h2>
        <p>When you send our quote form we receive the details you type: your name, phone number, email, city or zip, the service you need, your project details, your preferred contact method and, if you tick the box, your consent to receive text messages.</p>
        <h2>How we use it</h2>
        <p>We use these details to respond to your request and talk with you about your project.</p>
        <h2>Text messages</h2>
        <p>Placeholder for text-message terms, opt-out instructions and message frequency.</p>
        <h2>Contact</h2>
        <p>
          Questions about this policy: {config.businessName}, <a href={`tel:${config.phoneTel}`}>{config.phoneDisplay}</a>
          {has(config.email) && (
            <>
              , <a href={`mailto:${config.email}`}>{config.email}</a>
            </>
          )}
          .
        </p>
      </div>
    </section>
  );
}
