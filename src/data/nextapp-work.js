import { NEXTAPP } from "./nextapp";

/*
 * NextApp's work on the homepage (Home/NextAppWork), between Canvas Digital's film strip and the Sybrid
 * launches. Names are spelled exactly as the brief gives them.
 *
 * IMAGES ARE TEMPORARY. The final screens are not ready yet, so every project uses the TTS screenshot for
 * now: a web copy (public/images/nextapp/work/tts.webp, 72 kB) of the original public/images/nextapp/tts.png,
 * which stays untouched. To swap in a project's real screen, replace its `image` with its own
 * shot("/images/nextapp/work/<slug>.webp", width, height) and set a real `alt` (and drop `temporary`).
 * Frames follow each image's own proportions, so a screen of any aspect is shown whole.
 *
 * Copy: only TTS has a description, taken from what its screenshot shows. The other four have no
 * confirmed facts yet, so nothing is said about them beyond their names. Add `kind` and `brief` when
 * the real details arrive; the layout shows them when present and closes up when not.
 */
const shot = (src, width, height, blurDataURL) => ({ src, width, height, blurDataURL });

const TTS_SHOT = shot(
  "/images/nextapp/work/tts.webp",
  1440,
  790,
  "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADQAQCdASoQAAkAA4BaJZgC7AC5/uaoQAD+8/c9cvBVx4iPhJHFDhEr8+1yFsXY/ZydSssyRZOO8WYuFevJ5Fn86SDHjLQZq1tOrClRlnRFkFfKImVa+xug1gA="
);
// stand-in for the screens still to come (the TTS screenshot); its alt is empty, because it does not show
// the project named beside it
const TEMP_SHOT = TTS_SHOT;

export const NEXTAPP_WORK = [
  {
    slug: "tts",
    name: "TTS",
    kind: "LED sign app",
    brief: "Connect to an LED sign over Bluetooth, type a message, pick its colours and send it — with a live preview, scroll speed and a playlist of message slots.",
    image: TTS_SHOT,
    alt: "TTS: the app's LED Sign screen on a phone beside an LED sign spelling “TTS” in red",
  },
  { slug: "love-on-life", name: "LOVE ON LIFE", image: TEMP_SHOT, alt: "", temporary: true },
  { slug: "yestable", name: "YESTABLE", image: TEMP_SHOT, alt: "", temporary: true },
  { slug: "athleteop", name: "ATHLETEOP", image: TEMP_SHOT, alt: "", temporary: true },
  { slug: "marhopher-renewables", name: "MARHOPHER RENEWABLES", image: TEMP_SHOT, alt: "", temporary: true },
];

export const NEXTAPP_HOME = {
  logo: NEXTAPP.logo,
  path: NEXTAPP.path,
  // set in black label boxes, the last in signal red — the line treatment of NextApp's brand banner
  title: ["Five products.", "One studio.", "What's next."],
  lead: "NextApp is a digital product studio for mobile apps, games, web platforms and custom software. Here are five of the products it has built.",
};
