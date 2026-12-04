import { SYBRID, SYBRID_LAUNCHES } from "@/data/sybrid";

/*
 * /sybrid — the Sybrid brand profile. Every fact below comes from Sybrid's own website (research only,
 * never linked from this site): the homepage, about.php, services.php, offerings.php, products.php and
 * business-units, read 2026-12-04. Copy is rewritten in the studio's voice; nothing is added that those
 * pages don't state. Awards, client counts and partnerships are deliberately left out.
 *
 * Photography: Unsplash (Unsplash License), toned only by the page's scrims. Each section has its own.
 */
export const SYBRID_PATH = "/sybrid";

const img = (name, alt, focus = "50% 50%", focusSm = "50% 50%") => ({
  src: `/images/sybrid/${name}.webp`,
  srcSm: `/images/sybrid/${name}-sm.webp`, // 960×1500 portrait crop at the focal point, for phones
  width: 2400,
  alt,
  focus,
  focusSm,
});

export const PROFILE = {
  path: SYBRID_PATH,
  logo: SYBRID.logo,
  seo: {
    title: "Sybrid — Technology Solutions Company, Lakson Group | The Lincoln Media",
    description:
      "Sybrid, a Lakson Group company since 2008: software, IT, contact-centre, healthcare and business-process services, with offices in seven countries.",
  },

  // ---------- 01 · Hero ----------
  hero: {
    image: img("hero", "Rows of server racks lit in green and amber, their cabling running down each cabinet", "42% 50%"),
    eyebrow: ["A Lakson Group company", "Est. 2008"],
    title: "Sybrid",
    headline: "Integrated business solutions, built in Karachi and delivered around the globe.",
    intro:
      "Sybrid has stood its ground as a technology solutions company since 2008. As part of the Lakson Group, it brings software, IT, contact-centre and business-process services together for organisations around the globe.",
    reel: [
      { k: "Founded", v: "2008, Karachi" },
      { k: "Group", v: "Lakson Group" },
      { k: "Offerings", v: "Services · Products · Solutions · Consulting" },
    ],
  },

  // ---------- 02 · Story ----------
  story: {
    // a portrait cut of the Karachi aerial (1100×1375), framed as an editorial plate
    image: { src: "/images/sybrid/story-portrait.webp", width: 1100, height: 1375, alt: "Karachi from the air at night, its streets traced in amber light" },
    caption: "Karachi — where Sybrid's operations began",
    kicker: "The story",
    title: "Karachi, 2008.",
    titleEm: "Its operations have since expanded globally.",
    lead:
      "Sybrid began operations in Karachi in 2008 as a technology solutions company. It is part of the Lakson Group — established in 1954 and one of the largest business groups in Pakistan.",
    // about.php timeline — four moments that show the shape of the growth, as stated there
    moments: [
      { year: "2008", text: "Operations begin in Karachi." },
      { year: "2013", text: "An office opens in the UAE." },
      { year: "2014", text: "A technology division to scale the services portfolio." },
      { year: "2023", text: "An office in Australia." },
    ],
  },

  // ---------- 03 · What Sybrid does ----------
  services: {
    image: img("capabilities", "A developer at a desk lit by several monitors of code in a dark office", "62% 50%"),
    kicker: "What Sybrid does",
    title: "The people who serve a brand, and the systems they run on.",
    pillars: ["Services", "Products", "Solutions", "Consulting"],
    // services.php, grouped; names as Sybrid lists them, descriptions rewritten from that page
    groups: [
      { name: "Customer operations", text: "Contact-centre and business-process work for client-facing organisations.", items: ["Contact center — calls, email, chat & SMS", "Healthcare provider services — billing, coding, transcription, credentialing", "Managed services"] },
      { name: "Technology", text: "Software and IT, from the first website to enterprise systems.", items: ["Enterprise software development", "Web & app development", "eCommerce technology", "IT services", "Game development & art"] },
      { name: "Data & growth", text: "Turning data and markets into decisions.", items: ["Business intelligence & analytics", "Digital marketing", "Market research"] },
      { name: "Security & consulting", text: "Protecting the business, and the standards it runs to.", items: ["Cyber security, including Concave FORT", "ISO 27001 ISMS consultancy", "QMS consultancy"] },
    ],
    products: SYBRID_LAUNCHES.map((l) => ({ name: l.name, href: l.path })),
  },

  // ---------- 04 · Global presence & vision ----------
  global: {
    image: img("global", "The Earth at night seen from orbit, cities glowing along the curve of the planet", "50% 55%"),
    kicker: "Global presence",
    mission: "To serve clients' business models through sustainable business operations.",
    vision: "To grow as a socially responsible organisation offering diversified technology solutions.",
    values: ["We deliver customer satisfaction", "We are ethical in all our actions", "We strive for excellence"],
    lead:
      "From its customer-service locations Sybrid works around the clock — 24/7/365 — for customers around the globe.",
    // "Sybrid – Global Offices", as listed on about.php
    offices: [
      { country: "Pakistan", cities: ["Karachi", "Islamabad", "Lahore", "Peshawar", "Khairpur", "Abbottabad"] },
      { country: "United Arab Emirates", cities: ["Dubai"] },
      { country: "United States", cities: ["Carrollton, Texas", "Wilmington & Newark, Delaware", "New York", "San Francisco, California"] },
      { country: "Canada", cities: ["Toronto", "Montreal"] },
      { country: "Ireland", cities: ["Limerick"] },
      { country: "United Kingdom", cities: ["Waterlooville"] },
      { country: "Australia", cities: ["Millers Point, NSW"] },
    ],
  },

  // ---------- 05 · Close ----------
  close: {
    image: img("close", "Glass towers seen from street level, rising into a pale sky", "45% 50%"),
    title: "Moving business forward.",
    line: "Technology, services and the operations behind them — since 2008.",
  },
};
