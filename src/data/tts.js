import { TTS_PATH } from "./nextapp-project-paths";
import { NEXTAPP_PATH } from "./companies";

/*
 * /nextapp/tts: NextApp's first project, TTS, an IoT LED controller app, on its own page.
 *
 * Facts: the client's brief (2026-12-10: an IoT LED controller that connects to LED hardware over
 * Bluetooth and reflects the app's data on the connected sign instantly) and TTS's own design file
 * (TTS.pdf). The file holds the app's screens and TTS's own landing page, which names the three steps
 * (Connect, Create, Display), BLE or Classic Bluetooth, custom messages, live preview, brightness, speed
 * and display mode, the message playlist, screen address and slot control, and Write / Read / Notify
 * functions. Its lines "Smart control, brighter messages" and "Brighter ideas. A brighter world." are
 * TTS's own. Nothing else is claimed.
 *
 * Assets (public/images/nextapp/tts/): screens/ are the app's frames rendered at 2x (804 px wide);
 * panels/ are crops of the compose screen; product.webp is the file's product shot (phone beside a lit
 * LED sign); logo-red / logo-white are the TTS mark keyed off its artwork; icon.webp is its app icon.
 */
export { TTS_PATH };

const S = (key, h, alt) => ({ src: `/images/nextapp/tts/screens/${key}.webp`, width: 804, height: h, alt });
const P = (key, h, alt) => ({ src: `/images/nextapp/tts/panels/${key}.webp`, width: 715, height: h, alt });

export const TTS_SCREENS = {
  connect: S("connect", 1748, "Connect to your sign: choose BLE or Classic Bluetooth, then scan for the LED sign"),
  devices: S("devices", 1748, "Nearby BLE devices: 32 found, each with its signal strength and a Connect button"),
  services: S("services", 2244, "Select the characteristic the LED sign writes to, service by service (Read, Write, Notify)"),
  preview: S("preview-hjj", 1980, "Connected via BLE: a live preview of the sign, the message, sign settings, brightness, speed and playlist"),
  compose: S("compose", 1980, "Connected via BLE: “TTS” in red on the live preview, with the message, colours, sign settings, speed and playlist"),
};

export const TTS_PANELS = {
  connection: P("connection", 120, "Connected via BLE: LED sign is ready"),
  preview: P("preview", 212, "Live Preview: “TTS” in red LEDs"),
  message: P("message", 440, "Message: the text to display, its text colour and background, and Send Message"),
  settings: P("settings", 346, "Sign Settings: screen address (hex, 00 for all screens), slot and moving mode"),
  speed: P("speed", 158, "Speed: a slider, set to 5"),
  playlist: P("playlist", 325, "Message Playlist: slots A to I, tapped in the order they should cycle, and Send Playlist"),
};

export const TTS = {
  path: TTS_PATH,
  name: "TTS",
  number: "01",
  portfolio: `${NEXTAPP_PATH}#nx-work`,
  logo: { red: "/images/nextapp/tts/logo-red.webp", white: "/images/nextapp/tts/logo-white.webp", width: 600, height: 379 },
  icon: { src: "/images/nextapp/tts/icon.webp", width: 512, height: 512 },
  product: { src: "/images/nextapp/tts/product.webp", width: 1614, height: 975, alt: "The TTS app on a phone, connected via BLE, beside an LED sign spelling “TTS” in red" },
  share: { url: "/images/nextapp/tts/share.jpg", width: 1614, height: 975, alt: "The TTS app on a phone beside an LED sign spelling “TTS” in red" },
  seo: {
    title: "TTS: IoT LED Sign Controller App | NextApp | The Lincoln Media",
    description:
      "TTS is an IoT LED controller app by NextApp. It connects to LED signs over Bluetooth (BLE or Classic) and shows what you set in the app on the sign instantly: messages, colours, speed, slots and playlists.",
  },

  hero: {
    eyebrow: "NextApp · Project 01",
    tagline: "Smart control · Brighter messages",
    title: ["Your phone", "lights the sign."],
    intro:
      "TTS is an IoT LED controller. It connects to LED hardware over Bluetooth, and whatever you set in the app appears on the connected sign instantly.",
    marquee: "TTS · SMART CONTROL · BRIGHTER MESSAGES · ",
    meta: [
      { k: "Product", v: "IoT LED controller" },
      { k: "Link", v: "Bluetooth: BLE or Classic" },
      { k: "Platform", v: "Mobile app" },
      { k: "Built by", v: "NextApp" },
    ],
  },

  link: {
    kicker: "How it works",
    title: "Three steps from phone to sign.",
    steps: [
      { name: "Connect", text: "Scan for the LED sign and pair over Bluetooth, BLE or Classic, then choose the characteristic the sign writes to.", screens: ["devices", "services"] },
      { name: "Create", text: "Type the message, pick its text colour and background, and set the sign: screen address, slot, moving mode and speed.", screens: ["compose"] },
      { name: "Display", text: "Send it. The live preview shows the message as the sign will, and the connected sign shows it at once.", screens: ["preview"] },
    ],
  },

  surface: {
    kicker: "The control surface",
    title: "One screen runs the whole sign.",
    lead: "Every control of the LED sign sits on a single screen of the app, taken apart here panel by panel.",
    panels: [
      { key: "connection", name: "Connection", note: "BLE or Classic Bluetooth, and the sign's status at a glance." },
      { key: "preview", name: "Live preview", note: "The message as the sign will show it, before it is sent." },
      { key: "message", name: "Message", note: "Any text, its colour and its background, sent in one tap." },
      { key: "settings", name: "Sign settings", note: "Screen address (00 for every screen), slot and moving mode." },
      { key: "speed", name: "Speed", note: "How fast the message moves across the sign." },
      { key: "playlist", name: "Message playlist", note: "Slots A to I, cycled in the order they are tapped." },
    ],
  },

  hardware: {
    kicker: "App to hardware",
    title: "What the app says, the sign shows.",
    chips: ["Bluetooth Low Energy", "Classic Bluetooth", "Write · Read · Notify", "Multiple services", "Screen address & slots", "Brightness & speed"],
  },

  close: {
    marquee: "BRIGHTER IDEAS · A BRIGHTER WORLD · ",
    title: ["Brighter ideas.", "A brighter world."],
    line: "TTS, an IoT LED controller app by NextApp.",
  },
};
