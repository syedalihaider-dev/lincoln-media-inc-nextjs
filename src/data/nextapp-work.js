import { NEXTAPP } from "./nextapp";
import { CREW_LEDGER_PATH } from "./crew-ledger-path";
import { TTS_PATH, LOVE_ON_LIFE_PATH, ATHLETEOP_PATH, YESTABLE_PATH } from "./nextapp-project-paths";

/*
 * NextApp's work on the homepage (Home/NextAppWork), between Canvas Digital's film strip and the Sybrid
 * launches. Names are spelled exactly as the brief gives them.
 *
 * Images: each project's own screen, as web copies (1600 px webp) in public/images/nextapp/work/ of the
 * originals in public/images/nextapp/ (untouched): tts.png → tts.webp, love-on-life.png, yes-table.png →
 * yestable.webp, athlete-opcenter.png → athleteop.webp, crew-ledger.png → crew-ledger.webp.
 * Frames follow each image's own proportions, so a screen of any aspect is shown whole.
 *
 * Copy: only TTS has a description, taken from what its screenshot shows. The other four have no
 * confirmed facts yet, so nothing is said about them beyond their names. Add `kind` and `brief` when
 * the real details arrive; the layout shows them when present and closes up when not.
 *
 * `href`: a project with its own detail page (all five: TTS, LOVE ON LIFE, ATHLETEOP, YESTABLE and CREW LEDGER). Both
 * showcases link it; projects without one render exactly as before.
 */
const shot = (src, width, height, blurDataURL) => ({ src, width, height, blurDataURL });

const TTS_SHOT = shot(
  "/images/nextapp/work/tts.webp",
  1440,
  790,
  "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADQAQCdASoQAAkAA4BaJZgC7AC5/uaoQAD+8/c9cvBVx4iPhJHFDhEr8+1yFsXY/ZydSssyRZOO8WYuFevJ5Fn86SDHjLQZq1tOrClRlnRFkFfKImVa+xug1gA="
);

export const NEXTAPP_WORK = [
  {
    slug: "tts",
    name: "TTS",
    href: TTS_PATH,
    kind: "LED sign app",
    brief: "Connect to an LED sign over Bluetooth, type a message, pick its colours and send it — with a live preview, scroll speed and a playlist of message slots.",
    image: TTS_SHOT,
    alt: "TTS: the app's LED Sign screen on a phone beside an LED sign spelling “TTS” in red",
  },
  { slug: "love-on-life", name: "LOVE ON LIFE", href: LOVE_ON_LIFE_PATH, image: shot("/images/nextapp/work/love-on-life.webp", 1600, 878, "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAQAgCdASoQAAkAAsBMJQBWACFUdeU68rGAAP73/0XzFFFD3HnetaeOX4YYuPJ2upGJZi3PwrDjqNKcNqsCFcPYtVq/vVx5rjpCafoqD8AAAA=="), alt: "LOVE ON LIFE: the Events Near You screen on a phone, beside the line “Bring your community together.”" },
  { slug: "athleteop", name: "ATHLETEOP", href: ATHLETEOP_PATH, image: shot("/images/nextapp/work/athleteop.webp", 1600, 876, "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAACwAQCdASoQAAkAAsBMJYwCdAEKf2gAAP74lTXPlFWuOdvwS32gKtzj7e3YFBKBHb5xX0/xpqQrb7BNQtHzT8QTGgCj0AAA"), alt: "ATHLETEOP: the daily dashboard on a phone, beside the line “Your training day, planned.”" },
  { slug: "yestable", name: "YESTABLE", href: YESTABLE_PATH, image: shot("/images/nextapp/work/yestable.webp", 1600, 878, "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAQAgCdASoQAAkAAsBMJYwCdAEUViea909AAP6jRmHPoAg/31X+iZBS10wg7y00KWv+ZG7rgAYPUb4jjp/UBsqtLT9g+2qfoXdpWlv3eOXpWQWksR8KrXRf0tO44AAA"), alt: "YESTABLE: the Dinner Calendar and Invitations screen on a phone, beside the line “A place at the table.”" },
  // Fifth (2026-12-10): CREW LEDGER, the first project with its own page
  { slug: "crew-ledger", name: "CREW LEDGER", href: CREW_LEDGER_PATH, image: shot("/images/nextapp/work/crew-ledger.webp", 1600, 878, "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADQAQCdASoKAAUAA4BaJQBOgCPqHHRkAAD+4ZWyOfoHqkMfF8M0c+L2vQeOdwbsOb405Ux/wAA="), alt: "CREW LEDGER: the Projects screen on a phone, with each project's manager and progress, beside the line “Every project at a glance.”" },
];

export const NEXTAPP_HOME = {
  // read lazily: src/data/nextapp.js imports this module too
  get logo() { return NEXTAPP.logo; },
  get path() { return NEXTAPP.path; },
  // set in black label boxes, the last in signal red — the line treatment of NextApp's brand banner
  title: ["Five products.", "One studio.", "What's next."],
  lead: "NextApp is a digital product studio for mobile apps, games, web platforms and custom software. Here are five of the products it has built.",
};

// /nextapp's Selected work: the same five projects, names and images, with the type, description and
// feature chips that section's layout sets for every project. Copy is only what each screenshot shows.
const PAGE_DETAILS = {
  tts: {
    brief: "A mobile app that puts an LED sign in your hands: connect to the sign over Bluetooth, type a message, choose its colours and send it — with a live preview, scroll speed and direction, and a playlist of message slots.",
    features: "Bluetooth pairing · Live preview · Sign settings · Message playlist",
  },
  "love-on-life": {
    kind: "Community events app",
    brief: "Find local nonprofit events and book your place: events near you with their date, place, price and tickets left, one tap to join, and a community feed to bring people together.",
    features: "Nearby events · Tickets · Community feed",
  },
  yestable: {
    kind: "Social dining app",
    brief: "Manage dinner invitations and see how each meal fits your dietary preferences: a dinner calendar of booked events, invitations scored for dietary compatibility, and what's coming up next.",
    features: "Dinner calendar · Invitations · Dietary match · Upcoming events",
  },
  athleteop: {
    kind: "Athlete training app",
    brief: "See your practice schedule, workout and meals in one daily dashboard: today's practices and games, the day's workout from warm-up to cooldown, meals for before and after training, and a PR board.",
    features: "Calendar · Workouts · Nutrition · PR board",
  },
  "crew-ledger": {
    kind: "Enterprise operations platform",
    brief: "A multi-role operational system for renewable energy projects: field technicians check in and out for timesheets and payroll, managers assign resources and track progress with detailed reporting, and clients follow their projects in real time.",
    features: "Four user roles · Check-in & check-out · Timesheets & payroll · Project reporting",
  },
};
export const NEXTAPP_PAGE_WORK = NEXTAPP_WORK.map((p) => ({ ...p, ...PAGE_DETAILS[p.slug] }));
