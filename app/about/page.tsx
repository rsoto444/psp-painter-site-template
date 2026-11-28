import Link from "next/link";
import { config, has, trustFacts } from "@/lib/site";
import { pageMetadata, titleFor } from "@/lib/seo";
import Picture from "../_components/Picture";
import ServiceAreas from "../_components/ServiceAreas";
import ReviewsBlock from "../_components/ReviewsBlock";

export const metadata = pageMetadata({
  title: titleFor(`About ${config.businessName}`),
  description: `About ${config.businessName}, a residential painting company serving ${config.city}, ${config.state} and nearby cities.`,
  path: "/about",
});

export default function AboutPage() {
  const facts = trustFacts();
  const hasOwner = has(config.ownerName) || has(config.ownerBio);
  return (
    <>
      <section className="page-hero page-hero-short">
        <div className="container">
          <h1>About {config.businessName}</h1>
        </div>
      </section>
      <section className="section">
        <div className={`container ${has(config.ownerPhoto) ? "two-col" : "narrow"}`}>
          <div>
            <p className="lead-dark">{config.copy.aboutLong}</p>
            {hasOwner && (
              <>
                <h2>{has(config.ownerName) ? `Meet ${config.ownerName}` : "Meet the owner"}</h2>
                {has(config.ownerBio) && <p>{config.ownerBio}</p>}
              </>
            )}
            {facts.length > 0 && (
              <ul className="facts">
                {facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            )}
            <p>
              <Link href="/contact" className="btn btn-primary">
                Get a free quote
              </Link>
            </p>
          </div>
          {has(config.ownerPhoto) && (
            <Picture file={config.ownerPhoto} alt={has(config.ownerName) ? config.ownerName : `Owner of ${config.businessName}`} sizes="(min-width: 900px) 40vw, 100vw" className="rounded" />
          )}
        </div>
      </section>
      <section className="section section-alt">
        <div className="container narrow">
          <ServiceAreas />
        </div>
      </section>
      <ReviewsBlock />
    </>
  );
}
