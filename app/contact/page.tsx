import { nameAtEnd, config, has, hoursLines } from "@/lib/site";
import { pageMetadata, titleFor } from "@/lib/seo";
import Quote from "../_components/Quote";
import ServiceAreas from "../_components/ServiceAreas";

export const metadata = pageMetadata({
  title: titleFor("Get a Free Painting Quote"),
  description: `Request a free painting quote from ${nameAtEnd}. Call ${config.phoneDisplay} or send the form and we'll get back to you.`,
  path: "/contact",
});

export default function ContactPage() {
  const hours = hoursLines();
  return (
    <>
      <section className="page-hero page-hero-short">
        <div className="container">
          <h1>Get a free painting quote</h1>
          <p className="lead">Send the form below or call us. Either way, we&apos;ll talk through your project.</p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-grid">
          <Quote heading="Tell us about your project" />
          <aside className="contact-aside" aria-label="Contact details">
            <h2>Call or email</h2>
            <p className="big-phone">
              <a href={`tel:${config.phoneTel}`}>{config.phoneDisplay}</a>
            </p>
            {has(config.email) && (
              <p>
                <a href={`mailto:${config.email}`}>{config.email}</a>
              </p>
            )}
            {hours.length > 0 && (
              <>
                <h2>Hours</h2>
                <ul className="plain">
                  {hours.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </>
            )}
            <ServiceAreas />
          </aside>
        </div>
      </section>
    </>
  );
}
