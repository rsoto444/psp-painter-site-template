import type { SiteConfig } from "./lib/types";

// ============================================================================
//  THE ONLY FILE YOU EDIT FOR A NEW CLIENT (plus the /images folder).
//  See NEW_CLIENT.md. Leave an optional value empty and it disappears from
//  the site. Never type a fact the owner has not confirmed.
// ============================================================================
//  This copy is the DEMO business: Demo Ridge Painting Co. It is fictional.
// ============================================================================

const config: SiteConfig = {
  businessName: "Demo Ridge Painting Co.",
  url: "https://demo-ridge-painting.vercel.app", // "" = use the Vercel production URL automatically
  phoneDisplay: "(801) 555-0142",
  phoneTel: "+18015550142",
  email: "hello@example.com",
  city: "Provo",
  state: "UT",
  serviceAreas: ["Provo", "Orem", "Lehi", "American Fork", "Spanish Fork"],
  // Sample hours for the demo. Use the client's real hours.
  hours: [{ days: ["Mo", "Tu", "We", "Th", "Fr"], opens: "08:00", closes: "17:00" }],

  streetAddress: "",
  postalCode: "",
  licenseNumber: "",
  insured: null,
  yearFounded: null,
  ownerName: "",
  ownerBio: "",
  ownerPhoto: "",
  googleBusinessProfileUrl: "",
  googleReviewsUrl: "",
  googleReviewLink: "",

  copy: {
    homeHeadline: "Interior and Exterior House Painting in Provo, UT",
    homeSubhead:
      "Walls, ceilings, trim, siding and cabinets for homes across Utah County. Tell us about your project and we'll get back to you with next steps.",
    aboutShort:
      "Demo Ridge Painting Co. paints homes in Provo, Orem, Lehi, American Fork and Spanish Fork. We handle interior rooms, home exteriors and kitchen cabinets.",
    aboutLong:
      "Demo Ridge Painting Co. is a residential painting company serving Provo and nearby Utah County cities. We paint interior rooms, home exteriors and kitchen cabinets. Every project starts with a conversation about what you want done, then a walkthrough and a written quote.",
    thankYouNext:
      "We'll review your project details and contact you using the method you picked. If your project is urgent, call us now.",
  },

  services: [
    {
      slug: "interior-painting",
      name: "Interior Painting",
      short: "Walls, ceilings, trim and doors, with furniture and floors protected while we work.",
      description:
        "Fresh paint changes how a room feels. We paint living rooms, bedrooms, kitchens, bathrooms, hallways and stairwells, from a single accent wall to a whole-house repaint.",
      included: [
        "Walls, ceilings, baseboards, trim and interior doors",
        "Moving and covering furniture, covering floors",
        "Patching small holes and cracks before painting",
        "Caulking gaps along trim",
        "Daily tidy-up and a final walkthrough with you",
      ],
      process: [
        { title: "Tell us about the project", text: "Send the quote form or call. We ask a few questions about rooms, colors and timing." },
        { title: "Walkthrough and written quote", text: "We look at the space and give you a written quote that lists what is included." },
        { title: "Prep and protect", text: "Furniture moved and covered, floors protected, surfaces patched and sanded." },
        { title: "Paint", text: "Primer where it is needed, then finish coats on walls, ceilings and trim." },
        { title: "Final walkthrough", text: "We walk the rooms with you and touch up anything you point out." },
      ],
      image: "interior-living-room.jpg",
      imageAlt: "Living room with freshly painted sage green walls and white trim",
      hasPage: true,
    },
    {
      slug: "exterior-painting",
      name: "Exterior Painting",
      short: "Siding, trim, soffits, fascia, doors and garage doors, prepped for Utah weather.",
      description:
        "Exterior paint protects your home from sun, snow and temperature swings. We paint siding, trim, soffits, fascia, front doors, shutters and garage doors.",
      included: [
        "Siding, trim, soffits and fascia",
        "Front doors, shutters and garage doors",
        "Washing and scraping loose paint before painting",
        "Caulking gaps and spot-priming bare wood",
        "Covering plants, walkways and windows",
      ],
      process: [
        { title: "Tell us about the project", text: "Send the quote form or call. Photos of the house help if you have them." },
        { title: "Walkthrough and written quote", text: "We look at the house and give you a written quote that lists what is included." },
        { title: "Wash and prep", text: "Surfaces washed, loose paint scraped, gaps caulked, bare spots primed." },
        { title: "Paint", text: "Finish coats on siding and trim, scheduled around the weather." },
        { title: "Final walkthrough", text: "We walk around the house with you and touch up anything you point out." },
      ],
      image: "exterior-house.jpg",
      imageAlt: "Two-story house with newly painted blue-gray siding and white trim",
      hasPage: true,
    },
    {
      slug: "cabinet-painting",
      name: "Cabinet Painting",
      short: "Kitchen and bathroom cabinets cleaned, sanded, primed and painted for a smooth finish.",
      description:
        "Painting cabinets is a way to update a kitchen or bathroom without replacing the boxes. We paint cabinet doors, drawer fronts and frames.",
      included: [
        "Cabinet doors, drawer fronts and face frames",
        "Removing and labeling doors and hardware",
        "Degreasing, sanding and priming",
        "Finish coats suited to cabinets",
        "Reinstalling doors and hardware",
      ],
      process: [
        { title: "Tell us about the project", text: "Send the quote form or call. Tell us how many cabinets and the color you have in mind." },
        { title: "Walkthrough and written quote", text: "We look at the cabinets and give you a written quote that lists what is included." },
        { title: "Remove and prep", text: "Doors and hardware removed and labeled, surfaces cleaned, sanded and primed." },
        { title: "Paint", text: "Finish coats on doors, drawers and frames." },
        { title: "Reinstall and walkthrough", text: "Doors and hardware back on, then we check everything with you." },
      ],
      image: "cabinets-kitchen.jpg",
      imageAlt: "Kitchen with cabinets painted navy blue and brass handles",
      hasPage: true,
    },
  ],

  gallery: [
    { file: "interior-living-room.jpg", alt: "Living room with sage green walls and white trim", caption: "Living room, interior repaint" },
    { file: "exterior-house.jpg", alt: "Two-story house with blue-gray siding and white trim", caption: "Exterior repaint" },
    { file: "cabinets-kitchen.jpg", alt: "Kitchen with navy blue painted cabinets", caption: "Kitchen cabinets" },
    { file: "bedroom-terracotta.jpg", alt: "Bedroom with a terracotta accent wall", caption: "Bedroom accent wall" },
    { file: "exterior-front-door.jpg", alt: "Front entry with a newly painted red door", caption: "Front door" },
    { file: "hallway-white.jpg", alt: "Bright hallway with fresh white walls and gray doors", caption: "Hallway and doors" },
  ],

  brand: {
    primaryColor: "#1F4E79",
    accentColor: "#F2B544",
    logo: "/logo.svg",
    heroImage: "exterior-house.jpg",
    heroImageAlt: "Two-story house with newly painted blue-gray siding and white trim",
  },

  integrations: {
    chatWidgetId: "",
    analyticsId: "",
  },

  sms: {
    // TODO: attorney-approved consent wording. Paste the approved text below, then
    // set flags.smsConsentCheckbox to true. Never put TODO or placeholder text in
    // this string: the build stops if it does, so it can never reach a visitor.
    consentText: "",
  },

  flags: {
    demoMode: true,
    showCabinetPage: true,
    smsConsentCheckbox: false,
  },
};

export default config;
