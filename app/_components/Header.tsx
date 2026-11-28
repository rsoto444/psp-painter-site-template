import Link from "next/link";
import { config, servicePages } from "@/lib/site";

export const navLinks = [
  ...servicePages.map((s) => ({ href: `/${s.slug}`, label: s.name })),
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label={`${config.businessName} home`}>
          {config.brand.logo ? (
            <img src={config.brand.logo} alt="" width={40} height={40} />
          ) : null}
          <span>{config.businessName}</span>
        </Link>
        <nav aria-label="Main" className="nav-desktop">
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={`tel:${config.phoneTel}`}>
            {config.phoneDisplay}
          </a>
          <Link href="/contact" className="btn btn-primary btn-sm">
            Get a Quote
          </Link>
        </div>
        <details className="nav-mobile">
          <summary>Menu</summary>
          <nav aria-label="Mobile">
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
