import Link from "next/link";
import { config } from "@/lib/site";

export const metadata = { title: `Page not found | ${config.businessName}`, robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container narrow center">
        <h1>We can&apos;t find that page</h1>
        <p className="lead-dark">The page may have moved. Try one of these instead.</p>
        <div className="btn-row center-row">
          <Link href="/" className="btn btn-primary">
            Go to the home page
          </Link>
          <Link href="/contact" className="btn btn-outline">
            Get a free quote
          </Link>
        </div>
        <p>
          Or call <a href={`tel:${config.phoneTel}`}>{config.phoneDisplay}</a>.
        </p>
      </div>
    </section>
  );
}
