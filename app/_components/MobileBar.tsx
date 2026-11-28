import Link from "next/link";
import { config } from "@/lib/site";

// Sticky Call / Get a Quote bar, shown on small screens only (see globals.css).
export default function MobileBar() {
  return (
    <div className="mobile-bar">
      <a href={`tel:${config.phoneTel}`} className="btn btn-outline-light">
        Call {config.phoneDisplay}
      </a>
      <Link href="/contact" className="btn btn-accent">
        Get a Quote
      </Link>
    </div>
  );
}
