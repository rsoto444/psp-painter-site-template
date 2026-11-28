import Link from "next/link";
import { nameAtEnd, config } from "@/lib/site";
import { pageMetadata, titleFor } from "@/lib/seo";
import GalleryGrid from "../_components/GalleryGrid";

export const metadata = pageMetadata({
  title: titleFor("Painting Project Gallery"),
  description: `Photos of interior, exterior and cabinet painting projects by ${config.businessName} in ${config.city}, ${config.state}.`,
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <section className="page-hero page-hero-short">
        <div className="container">
          <h1>Our work</h1>
          <p className="lead">Photos of painting projects by {nameAtEnd}.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {config.gallery.length ? <GalleryGrid images={config.gallery} /> : <p>Photos coming soon.</p>}
          <p className="center">
            <Link href="/contact" className="btn btn-primary btn-lg">
              Get a free quote
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
