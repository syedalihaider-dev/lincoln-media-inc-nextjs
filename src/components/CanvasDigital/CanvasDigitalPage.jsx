import Image from "next/image";
import PageShell from "@/components/Common/PageShell";
import ScrollSync from "@/components/Common/ScrollSync";
import Button from "@/components/Common/Button";
import { StartButton } from "@/components/Common/CtaButtons";
import { SITE } from "@/data/site";
import { ROBOTS } from "@/config/site";
import { CANVAS } from "@/data/canvas-digital";
import { COMPANIES } from "@/data/companies";
import { CanvasWordmark, BracketLeft, BracketRight } from "./CanvasMarks";
import CanvasMotion from "./CanvasMotion";
import s from "./CanvasDigital.module.css";

const pad = (n) => String(n).padStart(2, "0");

/**
 * /canvas-digital — Canvas Digital, built from its own identity: black, white and the logo's yellow box;
 * angular stencil marks; the icon's two brackets. Four movements:
 *   01 Title + the canvas — the icon assembles on black; scrolling parts its brackets to the corners
 *      and a white canvas opens between them, carrying the studio's story (one pinned scene, desktop)
 *   02 Capabilities       — three disciplines on the canvas, each named in a yellow box
 *   03 On the canvas      — the studio's five projects hung on a yellow wall, each shown whole
 *   04 Ecosystem + close  — the three companies as an index; one way forward
 * Server-rendered; CanvasMotion is the only client code. Every link stays on this site.
 */
export default function CanvasDigitalPage() {
  const { hero, studio, capabilities, work, close } = CANVAS;

  return (
    <>
      <PageShell current={CANVAS.path}>
        <div className={s.page} data-canvas>
          {/* ---------- 01 · Title — and the canvas that opens out of it ---------- */}
          <section className={s.stage} aria-labelledby="cd-title" data-stage>
            <span className={s.plane} aria-hidden="true" />
            <div className={s.hero} data-hero>
              <nav className={s.crumbs} aria-label="Breadcrumb">
                <ol>
                  <li><a href="/">Home</a></li>
                  <li><a href="/#about">Partners</a></li>
                  <li aria-current="page">Canvas Digital</li>
                </ol>
              </nav>
              <h1 id="cd-title" className={s.wordmark}>
                <span className="lm-sr-only">Canvas Digital</span>
                <CanvasWordmark className={s.wordmarkSvg} />
              </h1>
              <p className={s.statement}>{hero.statement}</p>
              <p className={s.intro}>{hero.intro}</p>
              <div className={s.heroActions}>
                <Button href="#studio" icon="down">Step onto the canvas</Button>
              </div>
            </div>

            {/* the icon: its two brackets, which part to the corners as the canvas opens */}
            <div className={s.frame} data-frame>
              <span className={`${s.piece} ${s.pieceL}`} data-piece="l"><BracketLeft className={s.pieceSvg} /></span>
              <span className={`${s.piece} ${s.pieceR}`} data-piece="r"><BracketRight className={s.pieceSvg} /></span>
            </div>
            <p className={s.tagline} aria-hidden="true">{hero.tagline}</p>
            {/* where the brackets come to rest on the open canvas (measured by CanvasMotion) */}
            <span className={`${s.target} ${s.targetL}`} data-target="l" aria-hidden="true" />
            <span className={`${s.target} ${s.targetR}`} data-target="r" aria-hidden="true" />

            <div id="studio" className={s.canvas} data-canvas-panel>
              <div className={s.studio}>
                <p className={s.kicker}><span>01</span>{studio.kicker}</p>
                <h2 className={s.studioTitle}>
                  {studio.title.map((l) => <span key={l} className={s.mask}><span data-studio-line>{l}</span></span>)}
                </h2>
                <div className={s.studioSide} data-studio-side>
                  <p className={s.lead}>{studio.lead}</p>
                  <dl className={s.facts}>
                    {studio.facts.map((f) => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}
                  </dl>
                </div>
              </div>
            </div>
          </section>

          {/* ---------- 02 · Capabilities — three disciplines, each named in the logo's yellow box ---------- */}
          <section className={s.caps} aria-labelledby="cd-caps">
            <header className={s.capsHead}>
              <p className={s.kicker}><span>02</span>{capabilities.kicker}</p>
              <h2 id="cd-caps" className={s.h2}>{capabilities.title}</h2>
            </header>
            <div className={s.groups}>
              {capabilities.groups.map((g, n) => (
                <div key={g.name} className={s.group} data-group>
                  <h3 className={s.groupName}><span className={s.box} data-box /><span className={s.groupLabel}>{g.name}</span><i>{pad(n + 1)}</i></h3>
                  <ul className={s.items}>
                    {g.items.map((it) => (
                      <li key={it.name} className={s.item} data-item>
                        <span className={s.itemName}><mark>{it.name}</mark></span>
                        <span className={s.itemText}>{it.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* ---------- 03 · On the canvas — the studio's work, hung on a yellow wall ---------- */}
          <section className={s.wall} aria-labelledby="cd-work" data-wall>
            <header className={s.wallHead}>
              <p className={s.kicker}><span>03</span>{work.kicker}</p>
              <h2 id="cd-work" className={s.wallTitle}>{work.title}</h2>
              <p className={s.wallLead}>{work.lead}</p>
            </header>
            <ol className={s.hang}>
              {work.items.map((w, n) => (
                <li key={w.slug} className={s.hung} data-hung={n}>
                  <figure className={s.work}>
                    <span className={s.workFrame} data-work-frame>
                      <Image src={w.image} alt={w.alt} sizes="(max-width: 900px) 92vw, 60vw" className={s.workImg} data-work-img />
                      <span className={`${s.corner} ${s.cornerTL}`} aria-hidden="true" />
                      <span className={`${s.corner} ${s.cornerBR}`} aria-hidden="true" />
                    </span>
                    <figcaption className={s.label}>
                      <span className={s.labelNo}>{pad(n + 1)}</span>
                      <span className={s.labelName}>{w.name}</span>
                      <span className={s.labelKind}>{w.kind}</span>
                      <span className={s.labelBrief}>{w.brief}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------- 04 · The ecosystem, and the way forward ---------- */}
          <section className={s.close} aria-labelledby="cd-close" data-close>
            <div className={s.closeHead}>
              <p className={s.kicker}><span>04</span>{close.kicker}</p>
              <p className={s.closeLine}>{close.line}</p>
            </div>
            <ol className={s.index} aria-label="The three companies of the Lincoln Media ecosystem">
              {COMPANIES.map((c, n) => {
                const here = c.href === CANVAS.path;
                const body = (
                  <>
                    <span className={s.indexNo}>{pad(n + 1)}</span>
                    <span className={s.indexName}><span className={s.indexBox} aria-hidden="true" /><span className={s.indexWord}>{c.name}</span></span>
                    <span className={s.indexRole}>{here ? "You are here" : c.role}</span>
                    <span className={s.indexArrow} aria-hidden="true">{here ? "■" : "→"}</span>
                  </>
                );
                return (
                  <li key={c.key} className={`${s.indexRow} ${here ? s.here : ""}`} data-index-row>
                    {here ? <div className={s.indexInner} aria-current="page">{body}</div> : <a className={s.indexInner} href={c.href}>{body}</a>}
                  </li>
                );
              })}
            </ol>
            <div className={s.closeCta}>
              <h2 id="cd-close" className={s.closeTitle}>
                <span className={s.mask}><span data-close-line>{close.title[0]}</span></span>
                <span className={s.mask}><span data-close-line>to the <b>canvas.</b></span></span>
              </h2>
              <div data-close-rise><StartButton icon="right">Start a project</StartButton></div>
            </div>
          </section>
        </div>
        <CanvasMotion />
        <ScrollSync />
      </PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
    </>
  );
}

export function canvasMetadata() {
  const { title, description } = CANVAS.seo;
  const images = [CANVAS.share];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: CANVAS.path },
    robots: ROBOTS,
    openGraph: { type: "website", url: CANVAS.path, title, description, siteName: SITE.name, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((x) => x.url) },
  };
}

// Structured data: this page and the company it profiles — internal URLs only (no external company site)
function jsonLd() {
  const url = `${SITE.url}${CANVAS.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        name: CANVAS.seo.title,
        description: CANVAS.seo.description,
        url,
        isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
            { "@type": "ListItem", position: 2, name: "Partners", item: `${SITE.url}/#about` },
            { "@type": "ListItem", position: 3, name: "Canvas Digital", item: url },
          ],
        },
        about: {
          "@type": "Organization",
          name: "Canvas Digital",
          slogan: CANVAS.hero.tagline,
          description: CANVAS.hero.intro,
          parentOrganization: { "@type": "Organization", name: "Sybrid" },
          address: { "@type": "PostalAddress", addressLocality: "New York", addressCountry: "US" },
        },
      },
    ],
  };
}
