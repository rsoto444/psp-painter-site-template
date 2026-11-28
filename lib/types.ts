// The shape of site.config.ts. Every client site fills in this one object.
// Rule: an optional value left empty ("" / null / []) means "do not show it".
// Nothing on the site is allowed to invent a value that is not here.

export type DayCode = "Mo" | "Tu" | "We" | "Th" | "Fr" | "Sa" | "Su";

export type HoursRow = {
  /** Days this row covers, e.g. ["Mo","Tu","We","Th","Fr"]. */
  days: DayCode[];
  /** 24-hour time, "08:00". */
  opens: string;
  /** 24-hour time, "17:00". */
  closes: string;
};

export type Service = {
  /** URL slug. interior-painting, exterior-painting and cabinet-painting get their own page. */
  slug: string;
  name: string;
  /** One or two sentences for the service card. */
  short: string;
  /** Intro paragraph on the service page. */
  description: string;
  /** "What is included" bullet list on the service page. */
  included: string[];
  /** Process steps on the service page. */
  process: { title: string; text: string }[];
  /** File in /images, e.g. "interior-living-room.jpg". */
  image: string;
  imageAlt: string;
  /** true = this service has its own page. Extras (e.g. deck staining) usually stay false. */
  hasPage: boolean;
};

export type GalleryImage = {
  /** File in /images. */
  file: string;
  alt: string;
  /** Optional short caption under the photo. */
  caption?: string;
};

export type SiteConfig = {
  // ---------- Business basics (required) ----------
  businessName: string;
  /** Production URL with https:// and no trailing slash. Leave "" to use the Vercel URL. */
  url: string;
  phoneDisplay: string;
  /** tel: format, digits with country code: "+18015550142". */
  phoneTel: string;
  email: string;
  city: string;
  /** Two-letter state code, "UT". */
  state: string;
  /** City names only. First one should be the home city. */
  serviceAreas: string[];
  /** Opening hours. Leave [] to hide hours everywhere. */
  hours: HoursRow[];

  // ---------- Optional facts (leave empty to hide) ----------
  streetAddress: string;
  postalCode: string;
  licenseNumber: string;
  /** null = say nothing about insurance. true = show "Insured". Never set true unless the owner confirmed it. */
  insured: boolean | null;
  /** e.g. 2011. null hides it. */
  yearFounded: number | null;
  ownerName: string;
  ownerBio: string;
  /** File in /images, or "". */
  ownerPhoto: string;
  googleBusinessProfileUrl: string;
  /** "Read our reviews" link (usually the Google Maps reviews URL). */
  googleReviewsUrl: string;
  /** "Leave a review" link (Google's write-a-review short link). */
  googleReviewLink: string;

  // ---------- Page copy ----------
  copy: {
    /** Home H1. Keep the service and the city in it. */
    homeHeadline: string;
    homeSubhead: string;
    /** Short "about" paragraph on the home page. Facts only. */
    aboutShort: string;
    /** Longer about text on the About page (used when ownerBio is empty too). */
    aboutLong: string;
    /** What happens after someone sends the form (Thank You page). */
    thankYouNext: string;
  };

  services: Service[];
  gallery: GalleryImage[];

  brand: {
    /** Buttons, links, header accents. Must pass 4.5:1 contrast with white text. */
    primaryColor: string;
    /** Highlights and the mobile Quote button. Must pass 4.5:1 with dark text. */
    accentColor: string;
    /** File in /public, e.g. "/logo.svg". "" shows the business name as text. */
    logo: string;
    /** Hero photo on the home page, file in /images. */
    heroImage: string;
    heroImageAlt: string;
  };

  integrations: {
    /** GoHighLevel / LeadConnector chat widget ID. "" = no chat widget. */
    chatWidgetId: string;
    /** Google Analytics 4 measurement ID, "G-XXXXXXX". "" = no analytics. */
    analyticsId: string;
  };

  sms: {
    /** Exact wording shown next to the optional text-message checkbox. */
    consentText: string;
  };

  flags: {
    /** Sample business: banner on every page, noindex, robots disallow all. */
    demoMode: boolean;
    showCabinetPage: boolean;
    smsConsentCheckbox: boolean;
  };
};
