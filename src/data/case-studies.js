// /case-studies — the exhibition of Canvas Digital's projects (src/data/work.js → CANVAS_WORK), the
// same ones the homepage film strip shows. Facts are only what each project's own interface shows: its
// name, what kind of product it is, what is on its screens. No results, clients or dates exist for any
// of them, so none are shown or invented. There are no detail pages, so the projects are not links.
// Imagery is the projects' own screenshots (public/images/canvas-digital); Sybrid's launches stay in
// the collection index, linking to their pages under /launches.
import { CANVAS_WORK, APP_WORK, LAUNCHES } from "@/data/work";
import leadIntelligence from "@public/images/canvas-digital/work/lead-intelligence.webp";

export const CS_PATH = "/case-studies";

// the rooms draw on Canvas Digital's five and the three app projects kept here as they were (APP_WORK)
const by = Object.fromEntries([...CANVAS_WORK, ...APP_WORK].map((c) => [c.slug, c]));

// Which project each room shows — each room has its own technique (see components/CaseStudies),
// matched to its screenshot: Lead Intelligence opens out of the hero, Branding & Media (whose screenshot
// carries its own giant wordmark, so no text is ever set over it) is walked as a corridor of framed
// details, Reelmind's dashboard assembles from slices, VoxBook's dark studio lives inside its lettering,
// and Tracking CRM is seen through the iris before the cut to the index.
export const ROOM = {
  overture: "lead-intelligence",
  gallery: "branding-and-media",
  assembly: "reelmind",
  lettering: "voxbook-ai",
  // TTS resolves out of an LED dot sheet; Marhofer's dashboard files itself together panel by panel;
  // Tire Eagle opens in its own yellow, which shrinks into the app's yellow header bar (a match cut)
  signal: "tts",
  ledger: "marhofer-timesheet",
  matchcut: "tire-eagle-app",
  iris: "tracking-crm",
};
// page order (the wall label steps through the rooms in this order)
export const ROOM_ORDER = Object.values(ROOM).flat();
export const ROOMS = ROOM_ORDER.map((slug) => by[slug]);
export const room = (slug) => by[slug];

export const STUDIO = "Canvas Digital";

export const CS_PAGE = {
  seo: {
    title: "Case Studies — Canvas Digital Projects | The Lincoln Media",
    description:
      "Eight projects by Canvas Digital: Lead Intelligence, Reelmind, VoxBook AI, Tracking CRM, Branding & Media, TTS, Marhofer Timesheet and Tire Eagle App — AI products, a business CRM, an agency website, an LED sign app, a workforce timesheet and a tire tracking platform.",
    image: leadIntelligence,
    imageAlt: "Lead Intelligence's Discover screen — a Canvas Digital project",
  },
  hero: {
    kicker: "Case studies · Canvas Digital",
    // the studio's own line for its work (homepage, Selected work chapter)
    lines: ["Built to perform.", "Designed to be felt."],
    intro: "Eight projects by Canvas Digital — AI products for leads, content and reading, a CRM, an agency website, and apps for LED signs, timesheets and tire tracking. Each one gets its own room.",
    cue: "Scroll to enter",
  },
  // where each screenshot sits in the opening collage: x/y = centre in % of the stage, w = width in vw,
  // r = frame aspect ratio (the screenshots are ~2:1; narrower frames show a detail of the interface,
  // cropped at `pos`), d = depth (0 far … 1 near); m = mobile placement [x, y, w] or null (hidden on phones)
  collage: [
    { slug: "reelmind", x: 36, y: 15, w: 16, r: 2.05, d: 0.4, m: [28, 18, 46] },
    { slug: "branding-and-media", x: 80, y: 20, w: 17, r: 2, d: 0.8, m: [74, 12, 40] },
    { slug: "tracking-crm", x: 72, y: 47, w: 8, r: 3 / 4, d: 0.9, pos: "60% 70%", m: [58, 50, 26] },
    { slug: "voxbook-ai", x: 90, y: 44, w: 11, r: 4 / 3, d: 0.65, pos: "28% 22%", m: null },
    { slug: "voxbook-ai", x: 13, y: 62, w: 17, r: 2.05, d: 0.55, m: [24, 78, 44] },
    { slug: "branding-and-media", x: 36, y: 89, w: 9, r: 1, d: 0.7, pos: "86% 16%", m: null },
    { slug: "tracking-crm", x: 66, y: 86, w: 17, r: 2.24, d: 0.45, m: [78, 86, 40] },
  ],
  gallery: {
    // the brief, split for the corridor: the lead panel, then the statement that fills word by word
    lead: "The website of a global integrated marketing and communication agency.",
    statement: "A cinematic, type-led homepage for a studio that turns people and businesses into impactful brands.",
    // detail crops of the screenshot — it is mostly its own wordmark, so these are typographic details:
    // object-position + zoom
    crops: [
      { pos: "47% 50%", zoom: 1.3, alt: "Detail: the orange ampersand at the centre of the homepage's wordmark" },
      { pos: "100% 50%", zoom: 1.2, alt: "Detail: film stills behind the lettering, top right of the homepage" },
    ],
    // three sections from the site's own navigation
    verbs: ["Growth.", "Media.", "Editorial."],
  },
  // the words of Reelmind's brief that light up once the dashboard is whole
  assembly: { lit: "what needs attention," },
  // Detail lenses: crops of a project's own screenshot. a = the lens's aspect ratio; pos = object-position
  // (object-fit: cover); zoom + origin = a further scale about that point, for small details
  signal: {
    lenses: [
      { key: "phone", a: 1 / 2, pos: "95% 50%", zoom: 1, origin: "50% 50%", alt: "Detail: the app's LED Sign screen — Bluetooth connection, live preview, message and sign settings" },
      { key: "sign", a: 16 / 9, pos: "50% 50%", zoom: 3, origin: "60% 95%", alt: "Detail: the LED sign itself, spelling “TTS” in red" },
    ],
  },
  ledger: {
    // the dashboard's own horizontal panels, top to bottom, in % of the screenshot's height; tab = the
    // panel's name from its screen, shown as a tab against that panel
    bands: [
      { from: 0, to: 8.4 },
      { from: 8.4, to: 20.5, tab: "Daily check-in" },
      { from: 20.5, to: 48.5, tab: "Salary report" },
      { from: 48.5, to: 78, tab: "Leave tracking" },
      { from: 78, to: 100, tab: "Certifications" },
    ],
  },
  matchcut: {
    // the app's yellow header bar, as a fraction of the screenshot's height (108 of 1269 px)
    bar: 0.0855,
    lenses: [
      { key: "cost", a: 1.15, pos: "100% 50%", zoom: 2.56, origin: "93% 42%", alt: "Detail: the Cost Analysis donut chart" },
      { key: "life", a: 3.2, pos: "50% 100%", zoom: 1.35, origin: "82% 100%", alt: "Detail: the Lifecycle Tracking bar chart, month by month" },
    ],
  },
  iris: { halves: ["Revenue, clients, invoices and teams —", "one admin dashboard for the whole operation."] },
  index: {
    kicker: "The full collection",
    title: "Every room, at a glance",
    launchesTitle: "Sybrid launches",
  },
  finale: {
    kicker: "Start a project",
    title: "Yours could be next.",
    text: "Eight projects, eight different problems. Tell us about yours.",
    primary: { label: "Start a project", href: "/contact-us#contact-form" },
    secondary: { label: "Get your AI build plan", href: "/" },
    video: { src: "/videos/nyc-night.mp4", mobileSrc: "/videos/nyc-night-mobile.mp4", poster: "/videos/nyc-night-poster.jpg" },
  },
};

export { LAUNCHES };
