import { YESTABLE_PATH } from "./nextapp-project-paths";
import { NEXTAPP_PATH } from "./companies";

/*
 * /nextapp/yestable: NextApp's fourth project, YESTABLE, on its own page.
 *
 * Facts: the client's brief (2026-12-10: an event management and guest intelligence platform — hosts
 * capture each guest's dietary restrictions, allergies, mood and preferences for an event and align the
 * experience to them; events, guest lists, invitations, engagement and attendance tracking) and the
 * app's design file (YesTableClient.pdf). Copy is taken from its screens: the welcome ("Got allergies?
 * Picky eaters? Friends who go gluten-free for fun? We've got you."), "Set Your Table", "Food
 * Boundaries & Beliefs", "Your Taste Personality" (Yuck or Yum?), "Your Roots & Rules", "We're Here For
 * You!", the dietary compatibility score on invitations, the host's Quick Report of allergens and
 * RSVPs, the guest list with notes and allergy flags, the food menu built from guest preferences (the
 * app's own "YesTable Menu" or picked manually), event comfort & accessibility, "Published!", the event
 * chat and guest updates. Nothing else is claimed.
 *
 * Assets (public/images/nextapp/yestable/): screens/ are the file's frames rendered at 2x (880 px wide);
 * photos/ are the dinner photographs and illustrations the app's design uses; logo / logo-cream are its
 * wordmark keyed off the splash. Never mixed with any other project's assets.
 */
export { YESTABLE_PATH };

const S = (key, alt, h = 1912, w = 880) => ({ src: `/images/nextapp/yestable/screens/${key}.webp`, width: w, height: h, alt });
const P = (key, w, h, alt) => ({ src: `/images/nextapp/yestable/photos/${key}.webp`, width: w, height: h, alt });

export const YT_SCREENS = {
  home: S("home", "Hi, Sarah: the dinner calendar of booked events, invitations and upcoming events"),
  welcome: S("welcome", "Welcome To YesTable: join as a guest or as a host"),
  allergens: S("allergens", "Food Boundaries & Beliefs: common allergens, each set from no allergy to severe allergy, or avoided for beliefs or culture"),
  taste: S("taste", "Your Taste Personality: Yuck or Yum? for cilantro, mushrooms, mayonnaise, olives and other polarizing foods", 2648),
  roots: S("roots-rules", "Your Roots & Rules: vegan, vegetarian, halal, kosher, keto, and the cuisines you're in the mood for"),
  access: S("access", "We're Here For You!: mobility concerns, seating requirements, a quiet area and extra assistance"),
  invitations: S("invitations", "Invitations: each dinner with its dietary compatibility score, Accept or Not Now"),
  event: S("event", "Gizelle Dinner Event: the invitation message, event comfort and accessibility, the host, date and place"),
  chat: S("chat", "The event's group chat: a guest asks for a nut-free sorbet, the host puts the main course to a vote"),
  guestUpdate: S("guest-update", "Guest Update Received: a guest has updated their profile, relevant to two of the host's events"),
  createEvent: S("create-event", "Create an Event: cover photo, name, date, time, type and location, with guest needs checked automatically"),
  guestList: S("guest-list", "Guest List: each guest with their table, confirmed, pending or declined, and allergy flags"),
  quickReport: S("quick-report", "Quick Report: the allergens list for an event, and RSVPs for each upcoming dinner"),
  menuPie: S("menu-pie", "Select Your Food Menu: the guests' taste preferences as a chart — vegan, vegetarian, gluten-free, dairy-free — with the YesTable menu or a manual pick"),
  comfort: S("comfort", "Event Comfort & Accessibility: a quiet space, larger seating, wheelchair access"),
  published: S("published", "Published! Let the RSVPlease roll in"),
};

export const YT_PHOTOS = {
  party: P("dinner-party", 1600, 1597, "Friends laughing around a candlelit dinner table, dishes labelled vegan and contains nuts"),
  host: P("host", 1600, 1597, "A host welcoming guests to a long, laid dinner table"),
  tabletop: P("tabletop", 777, 800, "A dinner table from above, a place card among the plates"),
  feast: P("feast", 1480, 1066, "A spread of dishes on a dark table"),
};

export const YESTABLE = {
  path: YESTABLE_PATH,
  name: "YESTABLE",
  number: "04",
  portfolio: `${NEXTAPP_PATH}#nx-work`,
  logo: { src: "/images/nextapp/yestable/logo.webp", width: 520, height: 523 },
  logoCream: { src: "/images/nextapp/yestable/logo-cream.webp", width: 520, height: 523 },
  menuStrip: { src: "/images/nextapp/yestable/screens/menu-items.webp", width: 2540, height: 468, alt: "Menu items in the app, each with its dietary labels: Caprese Skewers (vegetarian, contains dairy), Avocado Shrimp Ceviche (gluten-free, shellfish), Spiced Chickpea Falafel and more" },
  share: { url: "/images/nextapp/yestable/share.jpg", width: 1200, height: 630, alt: "Friends around a candlelit dinner table, from YESTABLE's design" },
  seo: {
    title: "YESTABLE: Event Management & Guest Intelligence App | NextApp | The Lincoln Media",
    description:
      "YESTABLE is an event management and guest intelligence app by NextApp: guests share allergies, diets, tastes and comfort needs; hosts create events, manage guest lists and invitations, read the allergens report and plan a menu that fits everyone.",
  },

  hero: {
    eyebrow: "NextApp · Project 04",
    tag: "RSVPlease",
    title: ["Set", "your table."],
    intro:
      "YESTABLE is an event management and guest intelligence platform. Guests share their allergies, diets, tastes and comfort needs once; hosts plan every event, guest list and menu around them.",
    placeCard: { top: "Your seat at", bottom: "the YesTable" },
    meta: [
      { k: "Product", v: "Event management & guest intelligence" },
      { k: "For", v: "Hosts and their guests" },
      { k: "Platform", v: "Mobile app" },
      { k: "Built by", v: "NextApp" },
    ],
  },

  welcome: {
    lines: ["Got allergies?", "Picky eaters?", "Friends who go gluten-free for fun?"],
    answer: "We've got you.",
    roles: [
      { name: "I'm a Guest", text: "Set your table once: food boundaries, taste, beliefs and comfort. Accept invitations that already know you." },
      { name: "I'm a Host", text: "Create the event, invite and seat the guest list, read the room and plan a menu that is safe for everyone." },
    ],
  },

  guest: {
    kicker: "The guest profile",
    title: "Everything a host should know, before the first course.",
    lead: "Four questions, set once and shared with a host only when the guest chooses. When they update it, they can send the update to their hosts.",
    cards: [
      { key: "allergens", name: "Food boundaries", note: "Peanuts to shellfish, from no allergy to severe — or avoided for beliefs or culture." },
      { key: "taste", name: "Taste personality", note: "Yuck or yum: cilantro, mushrooms, olives, blue cheese and more." },
      { key: "roots", name: "Roots & rules", note: "Vegan, vegetarian, halal, kosher, keto, and the cuisines they're in the mood for." },
      { key: "access", name: "Comfort", note: "Seating, a quiet area, and any extra assistance they may need." },
    ],
    chips: ["Peanuts", "Tree nuts", "Sesame", "Gluten", "Eggs", "Soy", "Fish", "Shellfish", "Dairy"],
  },

  host: {
    kicker: "For the host",
    title: "The evening, course by course.",
    courses: [
      { key: "createEvent", name: "Create the event", note: "Name, date, time, type — dinner party, birthday, cocktail, holiday, brunch — and place. Guest needs are checked automatically." },
      { key: "guestList", name: "Invite & seat", note: "Groups like family and friends, notes per guest, tables, and who has confirmed, is pending or declined — with allergy flags beside each name." },
      { key: "quickReport", name: "Read the room", note: "A quick report of the allergens across an event's guests, and the RSVPs for every upcoming dinner." },
      { key: "menuPie", name: "Plan the menu", note: "The guests' preferences, visualised, then the YesTable menu or the host's own pick, every dish labelled." },
      { key: "comfort", name: "Set the comforts", note: "A quiet space, larger seating, wheelchair access, pets or children present — so guests know before they come." },
      { key: "published", name: "Publish", note: "Let the RSVPlease roll in." },
    ],
  },

  table: {
    kicker: "At the table",
    title: "Invitations that know their guests.",
    tiles: [
      { key: "invitations", name: "A compatibility score", note: "Every invitation shows how well the dinner fits the guest's diet — before they accept." },
      { key: "event", name: "The event, in full", note: "The invitation message, the host, the place, and the comforts on offer." },
      { key: "chat", name: "A table to talk at", note: "Each event has its chat: a nut-free sorbet asked for, the main course put to a vote." },
      { key: "guestUpdate", name: "Always current", note: "A guest who updates their profile can send it to their hosts, flagged against the events it affects." },
    ],
  },

  close: {
    title: "You've set your seat at the YesTable.",
    line: "YESTABLE, an event management and guest intelligence app by NextApp.",
  },
};
