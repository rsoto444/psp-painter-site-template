import type { Metadata } from "next";
import { config, siteUrl, cityState, has, hoursSchema, servicePages } from "./site";
import manifest from "./images.generated.json";

const images = manifest as Record<string, { width: number; height: number; variants: { width: number; src: string }[] }>;

function ogImage(file: string) {
  const img = images[file];
  if (!img) return undefined;
  const v = img.variants.find((x) => x.width >= 1200) ?? img.variants[img.variants.length - 1];
  return { url: `${siteUrl}${v.src}`, width: v.width, height: Math.round((img.height / img.width) * v.width) };
}

/** Title, description, canonical, Open Graph, Twitter and robots for one page. */
export function pageMetadata({
  title, description, path, image = config.brand.heroImage, noindex = false,
}: { title: string; description: string; path: string; image?: string; noindex?: boolean }): Metadata {
  const url = `${siteUrl}${path === "/" ? "" : path}` || siteUrl;
  const og = ogImage(image);
  const hide = noindex || config.flags.demoMode;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: hide ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: "website",
      url,
      siteName: config.businessName,
      title,
      description,
      locale: "en_US",
      images: og ? [og] : undefined,
    },
    twitter: { card: og ? "summary_large_image" : "summary", title, description, images: og ? [og.url] : undefined },
  };
}

/** "Interior Painting in Provo, UT | Demo Ridge Painting Co." */
export function titleFor(topic: string): string {
  return `${topic} in ${cityState} | ${config.businessName}`;
}

/** schema.org HousePainter built only from values that exist in the config. No ratings, no reviews. */
export function businessJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HousePainter",
    "@id": `${siteUrl}/#business`,
    name: config.businessName,
    url: siteUrl,
    telephone: config.phoneTel,
    areaServed: config.serviceAreas.map((c) => ({
      "@type": "City",
      name: `${c}, ${config.state}`,
    })),
  };
  if (has(config.email)) data.email = config.email;
  const logo = has(config.brand.logo) ? `${siteUrl}${config.brand.logo}` : undefined;
  if (logo) data.logo = logo;
  const hero = ogImage(config.brand.heroImage);
  if (hero) data.image = hero.url;
  if (has(config.streetAddress)) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: config.streetAddress,
      addressLocality: config.city,
      addressRegion: config.state,
      ...(has(config.postalCode) ? { postalCode: config.postalCode } : {}),
      addressCountry: "US",
    };
  }
  if (config.hours.length) data.openingHoursSpecification = hoursSchema();
  if (config.yearFounded) data.foundingDate = String(config.yearFounded);
  if (has(config.ownerName)) data.founder = { "@type": "Person", name: config.ownerName };
  if (has(config.googleBusinessProfileUrl)) data.sameAs = [config.googleBusinessProfileUrl];
  if (servicePages.length) {
    data.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: "Painting services",
      itemListElement: config.services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.short },
      })),
    };
  }
  return data;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteUrl}${it.path === "/" ? "" : it.path}` || siteUrl,
    })),
  };
}
