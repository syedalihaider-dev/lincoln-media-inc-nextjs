import { LOVE_ON_LIFE_PATH } from "./nextapp-project-paths";
import { NEXTAPP_PATH } from "./companies";

/*
 * /nextapp/love-on-life: NextApp's second project, LOVE ON LIFE, on its own page.
 *
 * Facts: the client's brief (2026-12-10: a hybrid social and event platform — event ticketing plus
 * community posting and interaction; organizers promote their events, people discover and take part,
 * and the community keeps the engagement going) and LOVE ON LIFE's own design file
 * (LoveOnLifeNGOApplication.pdf). The file's FAQ says what the platform is for, in its own words (used
 * verbatim below); everything else named here is on its screens: events near you, discover with search
 * and filters, event details with organizers to follow, a map and "Join for $40", tickets (pending, past,
 * canceled) with a QR pass, card payment, and the community feed (posts with image/video, check-in and
 * activity; like, comment, share). "#powerloveslife" is the brand's own line, from its logo. Nothing
 * else is claimed.
 *
 * Assets (public/images/nextapp/love-on-life/): screens/ are the app's frames rendered at 2x (880 px
 * wide); cards/ are the app's own event cards from the file; photos/ are the event photographs the app's
 * design uses; logo-light / logo-dark are the LOVE-ON LIFE mark keyed off the login and splash screens.
 */
export { LOVE_ON_LIFE_PATH };

const S = (key, alt) => ({ src: `/images/nextapp/love-on-life/screens/${key}.webp`, width: 880, height: 1912, alt });
const PH = (key, w, h, alt) => ({ src: `/images/nextapp/love-on-life/photos/${key}.webp`, width: w, height: h, alt });
const C = (key, h, alt) => ({ src: `/images/nextapp/love-on-life/cards/${key}.webp`, width: 691, height: h, alt });

export const LOL_SCREENS = {
  nearYou: S("near-you", "Events Near by You: a Young Education Program card with its place, date, distance, price and tickets left, Join Now, and the Community Feed below"),
  discover: S("discover", "Discover Events: search, filters and event cards, each with its date, price, tickets left and a Join Now button"),
  details: S("details", "Events Details: date and time, attendees, event organizers to follow, the location on a map, Mark in Calendar and Join for $40"),
  tickets: S("tickets", "Tickets: pending, past and canceled, each ticket with its code, date, price, Cancel and Pay"),
  pass: S("ticket-pass", "A ticket for Leadership skills: its QR code, date, price, location map and barcode"),
  payment: S("payment", "Payment Details: cardholder name, card number, expiry date and CVV, and Confirm"),
  community: S("community", "Community: Create Post with image or video, check-in and activity, and a post with likes, comments and share"),
  join: S("join", "Join / Discover Events: sign up with email, or join free with Google or Apple"),
  faq: S("faq", "FAQ's: what the platform is about, who can use it, whether it is free and how to sign up"),
};

export const LOL_CARDS = [
  C("card-education", 1087, "Event card: Young Education Program, Educational, Gotham City, 12 Sep 2025, $40, 7 tickets left"),
  C("card-business", 1069, "Event card: Business Conference, Business, Boston Plaza, 14 Sep 2025, $40, 7 tickets left"),
  C("card-music", 1064, "Event card: Album Release, Music, Avery Tower, 15–16 Sep 2025, $40, 7 tickets left"),
];

export const LOL_PHOTOS = {
  speaker: PH("speaker", 1600, 1066, "A speaker with a microphone addressing a full hall"),
  concert: PH("concert", 1600, 1066, "A live music night on a lit stage"),
  panel: PH("panel", 1600, 1600, "An audience in front of a panel discussion on stage"),
  lecture: PH("lecture", 1600, 897, "An audience with laptops at a lecture"),
  program: PH("program", 1600, 900, "A packed hall facing a stage and screens"),
  tickets: PH("tickets", 1600, 1600, "A hand holding a fan of red event tickets"),
};

export const LOVE_ON_LIFE = {
  path: LOVE_ON_LIFE_PATH,
  name: "LOVE ON LIFE",
  number: "02",
  portfolio: `${NEXTAPP_PATH}#nx-work`,
  logo: {
    light: { src: "/images/nextapp/love-on-life/logo-light.webp", width: 520, height: 525 },
    dark: { src: "/images/nextapp/love-on-life/logo-dark.webp", width: 520, height: 743 },
  },
  share: { url: "/images/nextapp/love-on-life/share.jpg", width: 1600, height: 1600, alt: "An audience in front of a panel discussion, from LOVE ON LIFE's event design" },
  seo: {
    title: "LOVE ON LIFE: Community Events & Ticketing App | NextApp | The Lincoln Media",
    description:
      "LOVE ON LIFE is a hybrid social and event platform by NextApp: nonprofits create and promote their events, people discover them, book tickets and pay in the app, and a community feed keeps them talking.",
  },

  hero: {
    eyebrow: "NextApp · Project 02",
    tag: "#powerloveslife",
    title: ["Bring your", "community", "together."],
    intro:
      "LOVE ON LIFE is a hybrid social and event platform: event ticketing and a community feed in one app. Organizers promote their events, people discover them and take part, and the conversation carries on after.",
    meta: [
      { k: "Product", v: "Social and event platform" },
      { k: "For", v: "Nonprofits and their communities" },
      { k: "Platform", v: "Mobile app" },
      { k: "Built by", v: "NextApp" },
    ],
  },

  // The FAQ answer, as the app gives it
  about: {
    kicker: "What it's for",
    quote:
      "This platform allows Non-Profit Organizations (NPOs) to create, manage, and promote their events while enabling community members to discover and participate in them.",
    cite: "LOVE ON LIFE, FAQ's",
  },

  sides: {
    kicker: "Two sides, one app",
    title: "Tickets in one hand, community in the other.",
    events: {
      name: "Events & tickets",
      lead: "Every event a nonprofit puts on, ready to find and to book.",
      points: [
        "Events near you, with distance, date, price and tickets left",
        "Discover with search, categories and filters",
        "Event details: organizers to follow, the map, Mark in Calendar",
        "Tickets pending, past and canceled, each with its QR pass",
      ],
      screens: ["discover", "tickets"],
    },
    community: {
      name: "Community",
      lead: "A feed where the people going to an event meet before and after it.",
      points: [
        "Create posts with image or video, check-ins and activity",
        "Like, comment and share",
        "Follow the organizers behind the events",
        "A community feed on the home screen, under the events near you",
      ],
      screens: ["community", "nearYou"],
    },
  },

  loop: {
    kicker: "The engagement loop",
    title: "From a feed to a seat, and back to the feed.",
    steps: [
      { key: "nearYou", name: "Discover", text: "Events near you open the app: what's on, where, when, and how many tickets are left." },
      { key: "details", name: "Decide", text: "The details: who is organizing, who is going, where it is. Mark it in the calendar or join." },
      { key: "payment", name: "Book", text: "Pay by card in the app, with saved cards for a faster checkout next time." },
      { key: "pass", name: "Attend", text: "The ticket waits in Tickets, with a QR pass and the way there." },
      { key: "community", name: "Share", text: "Post the moment, check in, and keep the conversation going until the next event." },
    ],
  },

  moments: {
    kicker: "Every kind of gathering",
    title: "Learn, get inspired, do business, hear music.",
    categories: ["Educational", "Motivational", "Business", "Music"],
    tiles: ["panel", "concert", "speaker", "tickets", "lecture", "program"],
  },

  // The close's title is the brand's own line, hero.tag
  close: {
    line: "LOVE ON LIFE, a social and event platform by NextApp.",
  },
};
