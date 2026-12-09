import pages from "@/data/legacy-pages.json";
import { SITE } from "@/data/site";
import { ROUTE_ALIASES, ALIASED_SOURCES } from "@/data/route-aliases";
import { MOBILE_PATH } from "@/data/mobile-app-development";
import { APP_SERVICE_PATHS } from "@/data/app-services";
import { MARKETING_SERVICE_PATHS } from "@/data/marketing-services";
import { UIUX_PATH } from "@/data/ui-ux/main";
import { PSD_PATH } from "@/data/psd-to-html/main";
import { UIUX_INNER_PATHS } from "@/data/ui-ux/inner";
import { PSD_INNER_PATHS } from "@/data/psd-to-html/inner";
import { ECOM_INNER_PATHS, ECOM_LEGACY_PATHS } from "@/data/ecommerce/inner";
import { VIDEO_PATH } from "@/data/video-animation/main";
import { VIDEO_INNER_PATHS } from "@/data/video-animation/inner";
import { CS_PATH } from "@/data/case-studies";
import { CONTACT_PATH } from "@/data/contact";
import { LAUNCH_PATHS } from "@/data/sybrid";
import { SYBRID_PATH } from "@/data/sybrid-profile";
import { CANVAS_PATH, NEXTAPP_PATH } from "@/data/companies";
import { CREW_LEDGER_PATH } from "@/data/crew-ledger-path";
import { TTS_PATH, LOVE_ON_LIFE_PATH, ATHLETEOP_PATH, YESTABLE_PATH } from "@/data/nextapp-project-paths";
// (the Branding category page and its five service pages keep their legacy URLs, so they're already listed)

// Every page the site serves: the homepage plus all pre-built inner pages
export default function sitemap() {
  // legacy routes, with aliased ones listed under their live URL
  // plus the pages that exist only in src/app (no legacy copy): Mobile App Development and its children
  // and the Digital Marketing service pages (two have no legacy copy; CRO's legacy spelling redirects)
  // and the Video & Animation pages (no legacy copies)
  // (the nested e-commerce routes redirect to the platform pages at /services/<slug>)
  const legacyEcom = new Set(ECOM_LEGACY_PATHS);
  const routes = [...new Set([...Object.keys(pages).filter((r) => !ALIASED_SOURCES.has(r) && r !== "/services/conversion-rate-optimization" && !legacyEcom.has(r)), ...Object.keys(ROUTE_ALIASES), MOBILE_PATH, ...APP_SERVICE_PATHS, ...MARKETING_SERVICE_PATHS, UIUX_PATH, PSD_PATH, ...UIUX_INNER_PATHS, ...PSD_INNER_PATHS, ...ECOM_INNER_PATHS, VIDEO_PATH, ...VIDEO_INNER_PATHS, CS_PATH, CONTACT_PATH, ...LAUNCH_PATHS, SYBRID_PATH, CANVAS_PATH, NEXTAPP_PATH, TTS_PATH, LOVE_ON_LIFE_PATH, ATHLETEOP_PATH, YESTABLE_PATH, CREW_LEDGER_PATH])];
  return routes.map((route) => ({
    url: `${SITE.url}${route === "/" ? "" : route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.split("/").length > 2 ? 0.6 : 0.8,
  }));
}
