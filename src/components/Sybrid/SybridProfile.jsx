import Image from "next/image";
import PageShell from "@/components/Common/PageShell";
import ScrollSync from "@/components/Common/ScrollSync";
import Button from "@/components/Common/Button";
import { StartButton } from "@/components/Common/CtaButtons";
import { SITE } from "@/data/site";
import { ROBOTS } from "@/config/site";
import { PROFILE } from "@/data/sybrid-profile";
import SybridMotion from "./SybridMotion";
import s from "./SybridProfile.module.css";

const pad = (n) => String(n).padStart(2, "0");

/**
 * A section's photograph: the full frame on wide screens, a portrait crop cut at its focal point on phones
 * (so a phone never downloads 2400 px it would only crop). Only the hero loads eagerly.
 */
function Backdrop({ image, eager = false }) {
  return (
    <picture className={s.photo}>
      <source media="(max-width: 760px)" srcSet={image.srcSm} />
      {/* eslint-disable-next-line @next/next/no-img-element -- art-directed <picture>; images are unoptimised site-wide */}
      <img src={image.src} alt={image.alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" style={{ "--focus": image.focus }} />
    </picture>
  );
}

/**
 * /sybrid — the Sybrid brand profile, cut like a brand film in five scenes. Each scene has its own
 * photograph and its own camera move (SybridMotion):
 *   01 Title sequence   — letterbox opens on the server floor, the name sets letter by letter
 *   02 The story        — an editorial spread: Karachi rises into its frame, the words set line by line
 *   03 What Sybrid does — four kinds of work scroll past one held photograph, which re-frames for each
 *   04 Global presence  — mission and vision line by line over the Earth at night; the offices flip in
 *   05 Close            — the last frame opens out to full screen; one line, one way forward
 * Server-rendered; SybridMotion is the only client code. Every link stays on this site.
 */
export default function SybridProfile() {
  const { hero, story, services, global, close } = PROFILE;

  return (
    <>
      <PageShell current={PROFILE.path}>
        <div className={s.page} data-sybrid>
          {/* ---------- 01 · Title sequence ---------- */}
          <section className={s.hero} aria-labelledby="sy-title" data-hero>
            <div className={s.heroMedia} data-hero-media><Backdrop image={hero.image} eager /></div>
            <span className={`${s.bar} ${s.barTop}`} data-bar aria-hidden="true" />
            <span className={`${s.bar} ${s.barBottom}`} data-bar aria-hidden="true" />

            <div className={s.heroCopy} data-hero-copy>
              <nav className={s.crumbs} aria-label="Breadcrumb" data-hero-rise>
                <ol>
                  <li><a href="/">Home</a></li>
                  <li><a href="/#about">Partners</a></li>
                  <li aria-current="page">Sybrid</li>
                </ol>
              </nav>
              <div className={s.heroTop}>
                <div className={s.heroLead}>
                  <p className={s.eyebrow} data-hero-rise>
                    <span className={s.logo}><Image src={PROFILE.logo} alt="Sybrid logo" sizes="110px" priority /></span>
                    {hero.eyebrow.map((e) => <span key={e}>{e}</span>)}
                  </p>
                  <p className={s.heroHeadline} data-hero-rise>{hero.headline}</p>
                </div>
                <div className={s.heroSide}>
                  <p className={s.heroIntro} data-hero-rise>{hero.intro}</p>
                  <div data-hero-rise><Button href="#story" icon="down">Enter the story</Button></div>
                </div>
              </div>
              <h1 id="sy-title" className={s.heroTitle} data-hero-title>{hero.title}</h1>
              <div className={s.reel}>
                {hero.reel.map((r) => (
                  <dl key={r.k} data-hero-reel><dt>{r.k}</dt><dd>{r.v}</dd></dl>
                ))}
                <div className={s.cue} aria-hidden="true" data-hero-reel><span />Scroll</div>
              </div>
            </div>
          </section>

          {/* ---------- 02 · The story — an editorial spread: Karachi as a framed plate, the words beside it ---------- */}
          <section id="story" className={s.story} aria-labelledby="story-title" data-story>
            <figure className={s.plate} data-plate>
              <span className={s.plateFrame} data-plate-frame>
                {/* eslint-disable-next-line @next/next/no-img-element -- images are unoptimised site-wide; lazy, sized */}
                <img src={story.image.src} width={story.image.width} height={story.image.height} alt={story.image.alt} loading="lazy" decoding="async" data-plate-img />
              </span>
              <figcaption className={s.plateCap}>{story.caption}</figcaption>
            </figure>
            <div className={s.storyText}>
              <p className={s.kicker}><span>02</span>{story.kicker}</p>
              <h2 id="story-title" className={s.storyTitle}>
                <span className={s.mask}><span data-story-line>{story.title}</span></span>
                <em className={s.mask}><span data-story-line>{story.titleEm}</span></em>
              </h2>
              <p className={s.storyLead} data-story-lead>{story.lead}</p>
              <ol className={s.moments} aria-label="Milestones">
                {story.moments.map((m) => (
                  <li key={m.year} className={s.moment} data-moment>
                    <span className={s.momentYear}>{m.year}</span>
                    <span className={s.momentText}>{m.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* ---------- 03 · What Sybrid does — four kinds of work beside one photograph that holds still ---------- */}
          <section className={s.services} aria-labelledby="services-title" data-services>
            <header className={s.servicesHead}>
              <p className={s.kicker}><span>03</span>{services.kicker}</p>
              <h2 id="services-title" className={s.servicesTitle} data-reveal>{services.title}</h2>
              <ul className={s.pillars} aria-label="Sybrid's offerings" data-pillars>
                {services.pillars.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </header>
            <div className={s.capabilities}>
              <div className={s.capMedia}>
                <div className={s.capFrame} data-cap-frame>
                  <Backdrop image={services.image} />
                  {/* the name of the group in view, set into the photograph's corner */}
                  <ul className={s.capLabels} aria-hidden="true">
                    {services.groups.map((g, n) => <li key={g.name} data-cap-label={n}><span>{pad(n + 1)}</span>{g.name}</li>)}
                  </ul>
                </div>
              </div>
              <ol className={s.groups} data-groups>
                {services.groups.map((g, n) => (
                  <li key={g.name} className={s.group} data-group={n}>
                    <span className={s.groupNo}>{pad(n + 1)}</span>
                    <h3 className={s.groupName}>{g.name}</h3>
                    <p className={s.groupText}>{g.text}</p>
                    <ul className={s.groupItems}>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
                  </li>
                ))}
              </ol>
            </div>
            <div className={s.servicesFoot} data-reveal>
              <h3 className={s.footTitle}>Sybrid&rsquo;s own products</h3>
              <ul className={s.products}>
                {services.products.map((p) => <li key={p.href}><a href={p.href}>{p.name}<span aria-hidden="true">→</span></a></li>)}
              </ul>
            </div>
          </section>

          {/* ---------- 04 · Global presence & vision ---------- */}
          <section className={s.global} aria-labelledby="global-title" data-global>
            <div className={s.globalMedia} data-global-media><Backdrop image={global.image} /></div>
            <div className={s.globalInner}>
              <p className={s.kicker}><span>04</span>{global.kicker}</p>
              <h2 id="global-title" className="lm-sr-only">Mission, vision and global offices</h2>
              <div className={s.statements}>
                <div className={s.statement}>
                  <span className={s.statementLabel}>Mission</span>
                  <p className={s.statementText} data-lines>{global.mission}</p>
                </div>
                <div className={s.statement}>
                  <span className={s.statementLabel}>Vision</span>
                  <p className={s.statementText} data-lines>{global.vision}</p>
                </div>
              </div>
              <ul className={s.values} aria-label="Core values">
                {global.values.map((v) => <li key={v} data-value>{v}</li>)}
              </ul>
              <div className={s.board}>
                <div className={s.boardHead}>
                  <h3 className={s.footTitle}>Global offices</h3>
                  <p className={s.note}>{global.lead}</p>
                </div>
                <ol className={s.boardRows} data-board>
                  {global.offices.map((o) => (
                    <li key={o.country} className={s.boardRow} data-row>
                      <span className={s.country}>{o.country}</span>
                      <span className={s.cities}>{o.cities.join(" · ")}</span>
                      <span className={s.count}>{pad(o.cities.length)}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* ---------- 05 · Close — one frame, one line, one way forward ---------- */}
          <section className={s.closing} aria-labelledby="close-title" data-close>
            <div className={s.closeStage}>
              <div className={s.closeMedia} data-close-media>
                <Backdrop image={close.image} />
              </div>
              <div className={s.closeCopy}>
                <h2 id="close-title" className={s.closeTitle}>
                  <span className={s.closeLine}><span data-close-line>{close.title}</span></span>
                </h2>
                <p className={s.closeStatement} data-close-rise>{close.line}</p>
                <div data-close-rise><StartButton icon="right">Start a conversation</StartButton></div>
              </div>
            </div>
          </section>
        </div>
        <SybridMotion />
        <ScrollSync />
      </PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
    </>
  );
}

export function sybridMetadata() {
  const { title, description } = PROFILE.seo;
  const images = [{ url: PROFILE.hero.image.src, width: 2400, height: 1347, alt: PROFILE.hero.image.alt }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: PROFILE.path },
    robots: ROBOTS,
    openGraph: { type: "website", url: PROFILE.path, title, description, siteName: SITE.name, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((x) => x.url) },
  };
}

// Structured data: this page and the organisation it profiles — internal URLs only (Sybrid is named, never linked)
function jsonLd() {
  const url = `${SITE.url}${PROFILE.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        name: PROFILE.seo.title,
        description: PROFILE.seo.description,
        url,
        isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
            { "@type": "ListItem", position: 2, name: "Partners", item: `${SITE.url}/#about` },
            { "@type": "ListItem", position: 3, name: "Sybrid", item: url },
          ],
        },
        about: {
          "@type": "Organization",
          name: "Sybrid",
          foundingDate: "2008",
          foundingLocation: "Karachi, Pakistan",
          parentOrganization: { "@type": "Organization", name: "Lakson Group" },
          description: PROFILE.hero.intro,
        },
      },
    ],
  };
}
