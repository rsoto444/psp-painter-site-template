import Link from "next/link";
import { config, cityState, listWords, serviceCards, has } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import Picture from "./_components/Picture";
import ServiceCards from "./_components/ServiceCards";
import ServiceAreas from "./_components/ServiceAreas";
import GalleryGrid from "./_components/GalleryGrid";
import ReviewsBlock from "./_components/ReviewsBlock";
import Quote from "./_components/Quote";

export const metadata = pageMetadata({
  title: `House Painters in ${cityState} | ${config.businessName}`,
  description: `${listWords(serviceCards.map((s) => s.name))} in ${listWords(config.serviceAreas)}. Request a free quote from ${config.businessName} or call ${config.phoneDisplay}.`,
  path: "/",
});

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>{config.copy.homeHeadline}</h1>
            <p className="lead">{config.copy.homeSubhead}</p>
            <div className="btn-row">
              <Link href="#quote" className="btn btn-accent btn-lg">
                Get a free quote
              </Link>
              <a href={`tel:${config.phoneTel}`} className="btn btn-outline-light btn-lg">
                Call {config.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="hero-media">
            <Picture file={config.brand.heroImage} alt={config.brand.heroImageAlt} sizes="(min-width: 900px) 45vw, 100vw" priority />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <h2 id="services-title">Painting services</h2>
          <ServiceCards />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container two-col">
          <div>
            <h2>About {config.businessName}</h2>
            <p>{config.copy.aboutShort}</p>
            <p>
              <Link href="/about">More about us</Link>
            </p>
          </div>
          <ServiceAreas />
        </div>
      </section>

      {config.gallery.length > 0 && (
        <section className="section" aria-labelledby="gallery-title">
          <div className="container">
            <h2 id="gallery-title">Recent work</h2>
            {config.flags.demoMode && <p className="muted">Demo site: these are licensed stock photos, not real projects.</p>}
            <GalleryGrid images={config.gallery.slice(0, 3)} />
            <p className="center">
              <Link href="/gallery" className="btn btn-outline">
                See the full gallery
              </Link>
            </p>
          </div>
        </section>
      )}

      <ReviewsBlock />

      <section className="section section-alt">
        <div className="container narrow">
          <Quote />
          {has(config.phoneDisplay) && (
            <p className="center form-alt">
              Prefer to talk? Call <a href={`tel:${config.phoneTel}`}>{config.phoneDisplay}</a>.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
