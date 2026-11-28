import { notFound } from "next/navigation";
import Link from "next/link";
import { nameAtEnd, config, cityState, listWords, servicePages, serviceBySlug } from "@/lib/site";
import { pageMetadata, titleFor, breadcrumbJsonLd } from "@/lib/seo";
import Picture from "../_components/Picture";
import ProcessSteps from "../_components/ProcessSteps";
import GalleryGrid from "../_components/GalleryGrid";
import ServiceCards from "../_components/ServiceCards";
import Quote from "../_components/Quote";
import JsonLd from "../_components/JsonLd";

// One static page per service with hasPage: true (cabinets only when showCabinetPage is on).
export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }) {
  const s = serviceBySlug((await params).service);
  if (!s) return {};
  return pageMetadata({
    title: titleFor(s.name),
    description: `${s.name} in ${listWords(config.serviceAreas)}. ${s.short} Request a free quote from ${nameAtEnd}.`,
    path: `/${s.slug}`,
    image: s.image,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const s = serviceBySlug((await params).service);
  if (!s) notFound();
  const photos = config.gallery.filter((g) => g.file !== s.image).slice(0, 3);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: s.name, path: `/${s.slug}` }])} />
      <section className="page-hero">
        <div className="container two-col">
          <div>
            <h1>
              {s.name} in {cityState}
            </h1>
            <p className="lead">{s.description}</p>
            <div className="btn-row">
              <Link href="#quote" className="btn btn-accent btn-lg">
                Get a free quote
              </Link>
              <a href={`tel:${config.phoneTel}`} className="btn btn-outline-light btn-lg">
                Call {config.phoneDisplay}
              </a>
            </div>
          </div>
          <Picture file={s.image} alt={s.imageAlt} sizes="(min-width: 900px) 45vw, 100vw" priority className="rounded" />
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <h2>What is included</h2>
            <ul className="checklist">
              {s.included.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>How it works</h2>
            <ProcessSteps steps={s.process} />
          </div>
        </div>
      </section>

      {photos.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <h2>Photos</h2>
            <GalleryGrid images={photos} />
          </div>
        </section>
      )}

      <section className="section">
        <div className="container narrow">
          <Quote defaultService={s.name} heading={`Get a free ${s.name.toLowerCase()} quote`} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2>Other services</h2>
          <ServiceCards exclude={s.slug} />
        </div>
      </section>
    </>
  );
}
