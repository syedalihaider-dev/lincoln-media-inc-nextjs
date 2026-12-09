// Case studies (pages under /work) and Sybrid's product launches (internal pages under /launches — src/data/sybrid.js).
// Copy comes from the existing case-study pages; images are sector photography, not product screenshots.
import aureum from "@public/images/work/aureum.jpg";
import belgravia from "@public/images/work/belgravia-london.jpg";
import betterhomes from "@public/images/work/betterhomes.jpg";
import bike from "@public/images/work/bike-store.jpg";
import crypto from "@public/images/work/cryptosouk.jpg";
import polly from "@public/images/work/polly.jpg";
import bagel from "@public/images/work/the-bagel-shak.jpg";
import upmatch from "@public/images/work/upmatch.jpg";
import leadIntelligence from "@public/images/canvas-digital/work/lead-intelligence.webp";
import reelmind from "@public/images/canvas-digital/work/reelmind.webp";
import voxbook from "@public/images/canvas-digital/work/vokbook-ai.webp";
import trackingCrm from "@public/images/canvas-digital/work/tracking-crm.webp";
import brandingMedia from "@public/images/canvas-digital/work/branding-and-media.webp";
import { SYBRID_LAUNCHES } from "./sybrid";

export const CASE_STUDIES = [
  { slug: "belgravia-london", name: "Belgravia London", sector: "Luxury Real Estate", year: 2025, services: "Web Design · Development · SEO", brief: "A cinematic digital home for prime London property — where architecture leads and the interface steps aside.", image: belgravia, alt: "Aerial view of London and the Thames at dusk" },
  { slug: "betterhomes", name: "BetterHomes", sector: "Property Platform", year: 2025, services: "Product Design · Development", brief: "Search, compare and book viewings in seconds. A property platform rebuilt around speed.", image: betterhomes, alt: "A modern house lit up at dusk" },
  { slug: "cryptosouk", name: "CryptoSouk", sector: "Fintech", year: 2024, services: "UX/UI · Web App · Branding", brief: "A trading experience that makes complex markets feel calm, legible and trustworthy.", image: crypto, alt: "Candlestick trading chart glowing on a dark screen" },
  { slug: "the-bagel-shak", name: "The Bagel Shak", sector: "Food & Beverage", year: 2024, services: "Branding · Packaging · E-commerce", brief: "A loud, hungry brand and an ordering flow that gets bagels into hands faster.", image: bagel, alt: "Fresh seeded bagels on a cooling rack" },
  { slug: "bike-store", name: "Bike Store", sector: "Retail E-commerce", year: 2024, services: "Shopify Plus · CRO", brief: "A performance storefront for performance machines — configurators, rich product stories, zero friction.", image: bike, alt: "A black road bike against a dark backdrop" },
  { slug: "polly", name: "Polly", sector: "SaaS", year: 2023, services: "Product Design · Front-end", brief: "Turning a dense analytics product into a dashboard teams actually enjoy opening.", image: polly, alt: "Analytics dashboard open on a laptop" },
  { slug: "upmatch", name: "Upmatch", sector: "Recruitment", year: 2023, services: "Web Platform · SEO · PPC", brief: "A hiring platform that matches people to roles — and recruiters to their sanity.", image: upmatch, alt: "A team meeting around laptops" },
  { slug: "aureum", name: "Aureum", sector: "Fine Jewellery", year: 2023, services: "Shopify Plus · Art Direction · Email", brief: "Quiet luxury, loud results. A Shopify Plus flagship for handcrafted fine jewellery.", image: aureum, alt: "A diamond ring resting on black velvet" },
];

// Canvas Digital's first five projects — the homepage film strip (Home/WorkShowcase) and the /case-studies rooms, shown after the studio's
// introduction. Screenshots are the products' own interfaces (public/images/canvas-digital/*.png, web
// copies in ./work), shown whole. Names are spelled as each product's own interface spells them; copy
// describes only what those interfaces show. No detail pages yet, so these are not links.

// Three more projects (added 2026-12-08), shown on the homepage strip, on /nextapp (Selected work) and as
// rooms on /case-studies. Their screenshots are served from the exact files supplied
// (public/images/nextapp/tts.png and marhofer.png, moved there 2026-12-09; canvas-digital/tire-eagle.jpg) — not imported (an import would
// re-publish them under /_next/static) — so each image is the same { src, width, height, blurDataURL }
// shape an import gives. Copy describes only what each screenshot shows; the Figma files could not be
// opened from here, so nothing beyond the screens is claimed (the figures on them are sample data).
const shot = (src, width, height, blurDataURL) => ({ src, width, height, blurDataURL });
export const APP_WORK = [
  {
    slug: "tts",
    name: "TTS",
    kind: "LED sign app",
    brief: "A mobile app that puts an LED sign in your hands: connect to the sign over Bluetooth, type a message, choose its colours and send it — with a live preview, scroll speed and direction, and a playlist of message slots.",
    features: "Bluetooth pairing · Live preview · Sign settings · Message playlist",
    image: shot("/images/nextapp/tts.png", 1440, 790, "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADQAQCdASoIAAQAAkA4JYgCdAD5ik6qAAD++1tAfMV2++ZYBdP/n8j+Xgnt3CkkpRh2ijkxSQ0JnBHBqGgAAA=="),
    alt: "TTS: the app's LED Sign screen on a phone beside an LED sign spelling “TTS” in red",
  },
  {
    slug: "marhofer-timesheet",
    name: "Marhofer Timesheet",
    kind: "Workforce timesheet",
    brief: "A timesheet portal for Marhofer Renewables' field workers: a daily check-in, salary at hourly, monthly and yearly rates, leave balances by type, and employment certificates — each in its own panel.",
    features: "Daily check-in · Salary report · Leave tracking · Certifications",
    image: shot("/images/nextapp/marhofer-2.png", 1920, 950, "data:image/webp;base64,UklGRjAAAABXRUJQVlA4ICQAAACwAQCdASoIAAQAAkA4JZwCdAEO92RQAP78pCKVMOrsIDvYgAA="),
    alt: "Marhofer Timesheet: a field worker's page with daily check-in, salary report, leave tracking and certifications",
  },
  {
    slug: "tire-eagle-app",
    name: "Tire Eagle App",
    kind: "Tire tracking platform",
    brief: "A tire tracker for the whole operation: inventory, tire and wheel details, maintenance alerts, suppliers and purchases in one sidebar, with reports on usage, cost and each tire's lifecycle.",
    features: "Inventory · Maintenance & alerts · Suppliers & purchases · Reports & analytics",
    image: shot("/images/canvas-digital/tire-eagle.jpg", 1920, 1269, "data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAAAQAgCdASoIAAUAAkA4JZQCdH8AGBtBxuoAAP784xILbkGaAjbg7vTUjE0eikXqx4th2UwA"),
    alt: "Tire Eagle App: the Reports & Analytics screen, with usage, cost and lifecycle charts beside the sidebar",
  },
];

// The homepage hero corridor's WebGL plates use the first five only: their light webp copies make
// cheap textures, where the new screenshots are full-size originals
export const PLATE_WORK = [
  { slug: "lead-intelligence", name: "Lead Intelligence", kind: "AI lead discovery", brief: "Searches public posts for people asking for development, marketing or automation help — then checks whether each one is a real buyer before it reaches the team.", features: "Discover · Prospects · Watch list · Signals", image: leadIntelligence, alt: "Lead Intelligence: the Discover screen, listing public requests with an AI check on each lead" },
  { slug: "reelmind", name: "Reelmind", kind: "Content automation", brief: "One workspace for social content: what's published, what's scheduled and what needs attention, with publishing activity across every connected platform.", features: "Dashboard · Insights · Calendar · Competitors", image: reelmind, alt: "Reelmind: the content dashboard with publishing activity and content status charts" },
  { slug: "voxbook-ai", name: "VoxBook AI", kind: "AI narration", brief: "Your books, read in the voice you choose. A voice studio for previewing narrators and tuning how every book is read.", features: "Library · Voice studio · Recordings · Bookmarks", image: voxbook, alt: "VoxBook AI: the Voice Studio, previewing a narrator and browsing English voices" },
  { slug: "tracking-crm", name: "Tracking CRM", kind: "Business CRM", brief: "One admin dashboard for the whole operation: revenue, clients, invoices and teams at a glance, with leads, brands, packages, refunds and chargebacks run from the same sidebar.", features: "Overview · Leads · Invoices · Chargebacks", image: trackingCrm, alt: "Tracking CRM: the admin overview, with revenue, client, invoice and team totals above a revenue-flow chart" },
  { slug: "branding-and-media", name: "Branding & Media", kind: "Agency website", brief: "The website of a global integrated marketing and communication agency: a cinematic, type-led homepage for a studio that turns people and businesses into impactful brands.", features: "Digital growth · Brand & media · Editorial · Contact", image: brandingMedia, alt: "Branding & Media: the homepage, its name set large over a collage of film stills" },
];

// Canvas Digital's own projects (/canvas-digital's wall): the five above. TTS and Marhofer are NextApp's
// (src/data/nextapp-work.js); APP_WORK stays only for the /case-studies rooms (src/data/case-studies.js).
export const CANVAS_WORK = PLATE_WORK;

// Every launch links to its own page on this site, never to Sybrid's external site
export const LAUNCHES = SYBRID_LAUNCHES.map((l) => ({ name: l.name, kind: l.kind, tags: l.tags.join(" · "), href: l.path, image: l.image }));

// The homepage's Canvas Digital film strip (Home/WorkShowcase) shows the original five only. The three app
// projects are presented on the homepage by NextApp's showcase instead (src/data/nextapp-work.js), so the
// two showcases never repeat a project; elsewhere (/case-studies, /canvas-digital, /nextapp) they stay.
export const CANVAS_HOME_WORK = PLATE_WORK;
