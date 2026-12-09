import { NEXTAPP_PATH } from "./companies";
import { NEXTAPP_PAGE_WORK } from "./nextapp-work";

/*
 * /nextapp — the NextApp company page. Every fact comes from NextApp's own website (nextappinc.com home
 * and about pages, read 2026-12-08; research only, never linked): its headline, its description as a
 * US-based digital product studio, its offices, the services and solutions it lists, the platforms it
 * names and its six-step process. Customer counts, team sizes, ratings and awards are deliberately left
 * out (the site shows them only as placeholders or image badges).
 *
 * Logo: cut from the brand banner (public/assets/partners/nextapp.png) — public/images/nextapp/
 * logo.png (light grounds) and logo-white.png (dark grounds), 820 × 223.
 */
export { NEXTAPP_PATH };

export const NEXTAPP = {
  path: NEXTAPP_PATH,
  logo: { src: "/images/nextapp/logo.png", white: "/images/nextapp/logo-white.png", width: 820, height: 223 },
  share: { url: "/assets/partners/nextapp.jpg", width: 1672, height: 941, alt: "The NextApp logo with the line “Your idea deserves a smarter digital plan.”" },
  seo: {
    title: "NextApp — Mobile Apps, Games & Software Studio | The Lincoln Media",
    description:
      "NextApp is a digital product studio for iOS, Android and cross-platform apps, games, AR/VR, web applications and custom software — from first idea to launched product.",
  },

  hero: {
    // set as three label boxes, the last one in signal red (as in the brand banner)
    lines: ["Your idea", "deserves a", "smarter digital plan."],
    intro: "A digital product studio for mobile apps, games, web platforms and custom software.",
    meta: [
      { k: "Studio", v: "US-based digital product studio" },
      { k: "Offices", v: "New York · Los Angeles" },
      { k: "Builds with", v: "iOS · Android · Flutter · React Native · Unity" },
    ],
  },

  about: {
    kicker: "What NextApp is",
    statement: "One technology partner for every digital need.",
    lead:
      "NextApp builds mobile apps, games, e-commerce platforms, web solutions and custom software, working across the USA and Pakistan.",
    principles: ["Understand before you build.", "Build for real users.", "Think beyond the launch."],
  },

  capabilities: {
    kicker: "Capabilities",
    title: "What NextApp builds.",
    bands: [
      { name: "Mobile apps", items: ["iOS", "Android", "Flutter", "React Native", "Cross-platform", "Wearables", "App Store Optimization"] },
      { name: "Games & immersive", items: ["Mobile games", "2D games", "AR/VR apps"] },
      { name: "Web & software", items: ["Web applications", "Mobile web apps", "Blockchain apps", "App prototyping"] },
      { name: "Solutions", items: ["Vending machine management", "Kiosk software", "Locker management"] },
    ],
  },

  // Selected work: NextApp's five projects (src/data/nextapp-work.js) — the same names and images as the
  // homepage's NextApp showcase (read lazily: that module imports this one)
  work: {
    kicker: "Selected work",
    title: ["Five products.", "Five different jobs."],
    get items() { return NEXTAPP_PAGE_WORK; },
  },
  process: {
    kicker: "How it works",
    title: "From first idea to fully launched product.",
    steps: [
      { name: "Project discussion", text: "Listening to the idea, its goals and its users, and shaping a brief." },
      { name: "Order confirmation", text: "Scope, timeline and budget agreed before work begins." },
      { name: "Research & wireframing", text: "User journeys mapped and the product laid out in wireframes." },
      { name: "UI/UX designing", text: "Design checked against usability and the business's goals." },
      { name: "App development", text: "Built in agile sprints, with a review at every milestone." },
      { name: "Testing & deployment", text: "Tested across devices and operating systems, then launched." },
    ],
  },

  close: {
    kicker: "The ecosystem",
    title: ["Have an idea?", "Make it the next app."],
    line: "NextApp is one of three companies in the Lincoln Media ecosystem.",
  },
};
