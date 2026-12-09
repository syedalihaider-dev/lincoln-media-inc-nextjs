import pages from "@/data/legacy-pages.json";
import { trimFontRequest } from "@/components/Common/fonts";
import { withSiteContact } from "@/lib/siteContact";
import { buttonHTML } from "@/components/Common/buttonMarkup";

/**
 * The guided AI intro, exactly as the original homepage (legacy/index.html) defines it.
 * Its markup is driven imperatively by public/app.js (orb, voice, questions, plan card), so it is
 * rendered verbatim as HTML rather than re-written as React — React must never re-render or
 * hydrate-patch it. Only the old studio site that followed it (and its scripts) is left out.
 */
const SITE_START = '<!-- The rest of the site stays hidden until the visitor finishes the questions -->';
// The previous studio site's motion stack — replaced by the React homepage
const DROP_SCRIPTS = /gsap|ScrollTrigger|lenis|site\.js/i;
const THREE_CDN = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
// Bump when public/app.js changes so browsers fetch the new engine
const APP_VERSION = 45;
const STYLES_VERSION = 44;
const LOGO_TEXT = '<span class="logo-text">THE&nbsp;LINCOLN<span>MEDIA</span></span>';
const LOGO_IMG = '<img class="logo-img" src="/images/logo.png" alt="The Lincoln Media" width="200" height="50" decoding="async" fetchpriority="high">';

// The guide's action buttons, re-rendered as the site's global button (Common/Button via buttonHTML: same
// DOM, classes, letter roll, disc and flood). Ids and data-* stay exactly as app.js binds them; the
// answer cards (.choices) keep their own option-box structure.
const BUTTONS = [
  ['<button class="cta" id="enterSound">Enter with sound <span class="mono">↵</span></button>', buttonHTML({ button: true, attrs: 'id="enterSound"', label: "Enter with sound", icon: "right" })],
  ['<button class="ghost" id="enterSilent">Enter in silence</button>', buttonHTML({ button: true, attrs: 'id="enterSilent"', label: "Enter in silence", variant: "outline", icon: "right", extra: "intro-ghost" })],
  [`<button class="cta" data-begin>Let's begin <span class="mono">PRESS ENTER ↵</span></button>`, buttonHTML({ button: true, attrs: "data-begin", label: "Let's begin", icon: "right", extra: "intro-act" }) + '<p class="mono gate-note">Or press Enter ↵</p>'],
  ['<a class="cta" href="#contact">Start this project</a>', buttonHTML({ href: "#contact", label: "Start this project" })],
  ['<button class="ghost" id="restartBtn">Retake</button>', buttonHTML({ button: true, attrs: 'id="restartBtn"', label: "Retake", variant: "outline", icon: "right", extra: "intro-ghost" })],
  // (app.js changes this label between steps through its data-roll spans)
  ['<button class="mono skip-intro" id="skipIntro">SKIP INTRO →</button>', buttonHTML({ button: true, attrs: 'id="skipIntro"', label: "Skip intro", variant: "outline", icon: "right", extra: "skip-intro intro-ghost" })],
];
function withSiteButtons(html) {
  return BUTTONS.reduce((out, [from, to]) => {
    if (!out.includes(from)) throw new Error(`Intro markup: button not found — ${from.slice(0, 48)}`);
    return out.replace(from, to);
  }, html);
}

function cut(str, from, to, label) {
  const a = str.indexOf(from);
  const b = to ? str.indexOf(to, a) : str.length;
  if (a < 0 || b < 0) throw new Error(`Intro markup: could not find ${label} in legacy/index.html`);
  return [a, b];
}

let cache;
export function introParts() {
  if (cache) return cache;
  const home = pages["/"];
  // (contact details come from src/config/site.js — values only, the markup is untouched)
  const body = withSiteContact(home.body);

  // Fixed chrome: WebGL canvas, HUD overlays, the intro header (logo, sound, menu) and its menu
  const [, mainAt] = cut(body, "", '<main id="top">', "<main>");
  // The intro header shows the studio's real logo (public/images/logo.png, the same artwork as the site
  // header) in place of the old typeset "THE LINCOLN MEDIA" lockup. width/height reserve its 4:1 box.
  if (!body.slice(0, mainAt).includes(LOGO_TEXT)) throw new Error("Intro markup: HUD logo lockup not found");
  const chrome = body.slice(0, mainAt).replace(LOGO_TEXT, LOGO_IMG);

  // The question-by-question experience, up to where the old studio site began
  const [expAt, siteAt] = cut(body, '<section class="experience"', SITE_START, "the experience section");
  const experience = withSiteButtons(body.slice(expAt, siteAt).trim());

  // Scripts after </main>, in their original order (three.js r128 → voice lines → app.js)
  const tail = body.slice(body.lastIndexOf("</main>"));
  const scripts = (tail.match(/<script\b[^>]*><\/script>/g) || [])
    .filter((s) => !DROP_SCRIPTS.test(s))
    // three.js r128 served from this site (public/vendor, immutable cache) instead of a third-party CDN:
    // the same file, without an extra DNS/TLS connection in front of the intro
    .map((s) => s.replace(THREE_CDN, "/vendor/three-r128.min.js").replace(/app\.js\?v=\d+/, `app.js?v=${APP_VERSION}`))
    // defer: same order (three → voice lines → app.js), still before DOMContentLoaded, but the parser and
    // the first paint no longer wait for ~190 kB of script to download and run. Everything app.js touches
    // is server-rendered markup above it, and React reaches app.js only through window.LMSite / window.LM.
    .map((s) => s.replace("<script src=", "<script defer src="));
  if (!scripts.some((s) => /app\.js/.test(s))) throw new Error("Intro markup: app.js script tag not found");

  // The intro's CSS reads <body class="locked" data-page="home"> before anything paints
  // A visitor who pressed "Skip intro" before (localStorage "lm-intro-skipped", written by app.js) is marked
  // "skipped returning" here, while the page parses — before the first paint — so the guide never flashes;
  // app.js then opens the homepage. Storage errors (private modes, blocked storage) just show the guide.
  // "Replay intro" (Home/Hero) loads /?intro=replay: that one load shows the guide even so, and the
  // parameter is dropped from the address at once, so a refresh afterwards opens on the homepage again.
  // The stored choice itself is left exactly as it was.
  const boot = `<script>document.body.className=${JSON.stringify(home.bodyClass)};document.body.setAttribute("data-page",${JSON.stringify(home.dataPage)});try{var replay=/[?&]intro=replay(&|$)/.test(location.search);if(replay)history.replaceState(history.state,"",location.pathname+location.hash);if(!replay&&localStorage.getItem("lm-intro-skipped")==="1")document.body.classList.add("skipped","returning")}catch(e){}</script>`;

  // The old studio site's stylesheet styles `.site > section` etc. and would leak into the new homepage.
  // The intro only needs a few of its rules, copied verbatim into public/intro-site.css.
  const SITE_CSS = /href="site\.css\?v=\d+"/;
  if (!SITE_CSS.test(home.head)) throw new Error("Intro markup: site.css link not found in <head>");
  // (STYLES_VERSION: bump when public/styles.css changes so browsers fetch the new file)
  const head = trimFontRequest(home.head.replace(SITE_CSS, 'href="intro-site.css?v=2"').replace(/styles\.css\?v=\d+/, `styles.css?v=${STYLES_VERSION}`));

  cache = { boot, head, chrome, experience, scripts: scripts.join("") };
  return cache;
}
