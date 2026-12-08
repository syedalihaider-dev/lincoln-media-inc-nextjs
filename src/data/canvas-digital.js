import { CANVAS_WORK } from "./work";
import { CANVAS_PATH } from "./companies";

/*
 * /canvas-digital — the Canvas Digital company page. Facts come from two places only:
 *  - Canvas Digital's own website (canvasdigital.net, read 2026-12-08; research only, never linked):
 *    its tagline, its description as a business unit of Sybrid (a Lakson Group company), its offices
 *    and the services it lists;
 *  - the projects already on this site (CANVAS_WORK in ./work), described only by what their
 *    own screens show.
 * No statistics, client counts or awards: the site states none of its own.
 */
export { CANVAS_PATH };

export const CANVAS = {
  path: CANVAS_PATH,
  logo: "/images/canvas-digital/logo.svg", // 539 × 246, drawn for dark grounds (CANVAS in white)
  share: { url: "/assets/partners/canvas-digital.jpg", width: 1672, height: 941, alt: "The Canvas Digital logo in black and yellow" },
  seo: {
    title: "Canvas Digital — Creative & Digital Studio | The Lincoln Media",
    description:
      "Canvas Digital, a business unit of Sybrid (a Lakson Group company): brand identity, websites, software, CRM and digital marketing — and the AI products built in its studio.",
  },

  hero: {
    tagline: "Go above and beyond — digitally.",
    statement: "We design brands for brands that change the world.",
    intro:
      "A creative and digital studio: the identity that sells a business, the websites and software it runs on, and the marketing that gets it seen.",
  },

  studio: {
    kicker: "The studio",
    title: ["Brand, build", "and growth —", "on one canvas."],
    lead:
      "Canvas Digital is a one-stop studio of digital marketing and branding experts. It helps businesses grow, widen their reach and drive sales, with quality assured and zero compromises.",
    facts: [
      { k: "Headquarters", v: "New York, USA" },
      { k: "Offices", v: "Delaware · Maryland · Karachi · Brighton" },
      { k: "Part of", v: "Sybrid, a Lakson Group company" },
    ],
  },

  capabilities: {
    kicker: "Capabilities",
    title: "Three disciplines. One studio.",
    groups: [
      {
        name: "Brand",
        items: [
          { name: "Brand identity", text: "An identity that sells the business behind it." },
          { name: "UI/UX design", text: "Interfaces designed around the people using them." },
          { name: "Video animation", text: "Explainers and motion for brands and products." },
          { name: "Content writing", text: "Editorial content built on keyword research and strategy." },
        ],
      },
      {
        name: "Build",
        items: [
          { name: "Website design & development", text: "Responsive, functional websites, designed and coded." },
          { name: "Software solutions", text: "Custom software that integrates with existing systems." },
          { name: "CRM", text: "Customer-relationship systems that keep the business in view." },
          { name: "Mobile apps", text: "Apps designed and built for the phone in your pocket." },
        ],
      },
      {
        name: "Grow",
        items: [
          { name: "Digital marketing", text: "Reaching customers where they search and shop." },
          { name: "Search engine optimisation", text: "SEO grounded in research and tested data." },
          { name: "Social media marketing", text: "Awareness built on trending keywords, hashtags and topics." },
          { name: "Amazon marketing", text: "Reaching shoppers and raising return on ad spend." },
          { name: "App optimisation & marketing", text: "Better rankings, impressions and reviews for apps." },
        ],
      },
    ],
  },

  work: {
    kicker: "On the canvas",
    title: "Built in the studio.",
    lead: "Eight projects by Canvas Digital — AI products, a CRM, an agency website, an LED sign app, a timesheet portal and a tire tracker — each shown whole, as its own screen shows it.",
    items: CANVAS_WORK,
  },

  close: {
    kicker: "The ecosystem",
    title: ["Bring your idea", "to the canvas."],
    line: "Canvas Digital is a business unit of Sybrid, and one of three companies in the Lincoln Media ecosystem.",
  },
};
