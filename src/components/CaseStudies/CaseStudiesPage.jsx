import dynamic from "next/dynamic";
import PageShell from "@/components/Common/PageShell";
import ScrollSync from "@/components/Common/ScrollSync";
import { SITE } from "@/data/site";
import { CS_PAGE, CS_PATH, ROOMS, STUDIO } from "@/data/case-studies";
import Overture from "./Overture/Overture";
import { ROBOTS } from "@/config/site";

const Gallery = dynamic(() => import("./Gallery/Gallery"));
const Assembly = dynamic(() => import("./Assembly/Assembly"));
const Signal = dynamic(() => import("./Signal/Signal"));
const Ledger = dynamic(() => import("./Ledger/Ledger"));
const Matchcut = dynamic(() => import("./Matchcut/Matchcut"));
const Iris = dynamic(() => import("./Iris/Iris"));
const Lettering = dynamic(() => import("./Lettering/Lettering"));
const Index = dynamic(() => import("./Index/Index"));
const Finale = dynamic(() => import("./Finale/Finale"));
const WallLabel = dynamic(() => import("./WallLabel/WallLabel"));

/**
 * /case-studies — Canvas Digital's projects as an exhibition in eight rooms (src/data/case-studies.js
 * says which project each room shows), each with its own technique, so no two scrolls feel alike:
 *   opening collage of the projects' screens → plate opens into Lead Intelligence (pinned) ·
 *   Branding & Media, a horizontal corridor (pinned) · Reelmind, slices assembling in WebGL (pinned) ·
 *   VoxBook AI, a fly-through of lettering (pinned) · TTS, resolving out of an LED dot sheet (pinned) ·
 *   Marhofer Timesheet, filed together panel by panel (pinned) · Tire Eagle App, its yellow cut down into
 *   the app's own header bar (pinned) · Tracking CRM, an iris on paper and a cut
 *   to black (pinned) · the collection index with a cursor preview (and Sybrid's launches) · the
 *   final frame. A wall label moves between rooms.
 * All project text is real HTML (headings, wall-label <dl>s). The projects have no detail pages, so
 * they are not links.
 */
export default function CaseStudiesPage() {
  return (
    <>
      <PageShell current={CS_PATH}>
        <Overture />
        <Gallery />
        <Assembly />
        <Lettering />
        <Signal />
        <Ledger />
        <Matchcut />
        <Iris />
        <Index />
        <Finale />
        <WallLabel />
        <ScrollSync />
      </PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
    </>
  );
}

export function caseStudiesMetadata() {
  const { title, description, image, imageAlt } = CS_PAGE.seo;
  const images = [{ url: image.src, width: image.width, height: image.height, alt: imageAlt }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: CS_PATH },
    robots: ROBOTS,
    openGraph: { type: "website", url: CS_PATH, title, description, siteName: SITE.name, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}

function jsonLd() {
  const url = `${SITE.url}${CS_PATH}`;
  const org = { "@type": "Organization", name: SITE.name, url: SITE.url };
  const studio = { "@type": "Organization", name: STUDIO };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: CS_PAGE.seo.title,
        description: CS_PAGE.seo.description,
        url,
        publisher: org,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: ROOMS.map((r, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "CreativeWork", name: r.name, description: r.brief, genre: r.kind, image: `${SITE.url}${r.image.src}`, keywords: r.features.replace(/ · /g, ", "), creator: studio },
          })),
        },
      },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE.url }, { "@type": "ListItem", position: 2, name: "Case Studies", item: url }] },
    ],
  };
}
