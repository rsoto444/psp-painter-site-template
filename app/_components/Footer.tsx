import Link from "next/link";
import { config, hoursLines, listWords, trustFacts, has } from "@/lib/site";
import { navLinks } from "./Header";

export default function Footer() {
  const hours = hoursLines();
  const facts = trustFacts();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-name">{config.businessName}</p>
          <p>
            <a href={`tel:${config.phoneTel}`}>{config.phoneDisplay}</a>
            {has(config.email) && (
              <>
                <br />
                <a href={`mailto:${config.email}`}>{config.email}</a>
              </>
            )}
          </p>
          {has(config.streetAddress) && (
            <p>
              {config.streetAddress}
              <br />
              {config.city}, {config.state} {config.postalCode}
            </p>
          )}
          {facts.length > 0 && <p className="footer-facts">{facts.join(" · ")}</p>}
        </div>
        <div>
          <p className="footer-heading">Service areas</p>
          <p>{listWords(config.serviceAreas)}</p>
          {hours.length > 0 && (
            <>
              <p className="footer-heading">Hours</p>
              <p>
                {hours.map((h) => (
                  <span key={h} className="block">
                    {h}
                  </span>
                ))}
              </p>
            </>
          )}
        </div>
        <nav aria-label="Footer">
          <p className="footer-heading">Pages</p>
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {config.businessName}
        </p>
      </div>
    </footer>
  );
}
