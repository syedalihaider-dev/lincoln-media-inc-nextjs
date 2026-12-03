import Image from "next/image";
import PageShell from "@/components/Common/PageShell";
import ScrollSync from "@/components/Common/ScrollSync";
import Button from "@/components/Common/Button";
import { StartButton } from "@/components/Common/CtaButtons";
import { SITE } from "@/data/site";
import { ROBOTS } from "@/config/site";
import { SYBRID, SYBRID_LAUNCHES, LAUNCHES_ANCHOR } from "@/data/sybrid";
import LaunchMotion from "./LaunchMotion";
import s from "./LaunchPage.module.css";

const pad = (n) => String(n).padStart(2, "0");

/**
 * /launches/<slug> — one Sybrid launch, presented as a product rather than a case study. One template,
 * driven by src/data/sybrid.js, in four movements:
 *   I   Hero — the name at full scale, the product on a lit plinth that settles as you scroll, key facts
 *   II  About — what it is, then its modules as a catalogue (sticky title on desktop)
 *   III Up close — the complete launch visual at full width, then why it matters
 *   IV  Next — the next launch as a large feature, the rest of the line-up, back to the homepage chapter
 * Everything is server-rendered; LaunchMotion is the only client code. All links stay on this site.
 */
export default function LaunchPage({ launch }) {
  const i = SYBRID_LAUNCHES.findIndex((l) => l.slug === launch.slug);
  const total = SYBRID_LAUNCHES.length;
  const next = SYBRID_LAUNCHES[(i + 1) % total];
  const others = SYBRID_LAUNCHES.filter((l) => l.slug !== launch.slug && l.slug !== next.slug);
  const l = launch;

  return (
    <>
      <PageShell current={l.path}>
        <div className={s.page} style={{ "--tone": l.tone }} data-launch>
          {/* ---------- I · Hero ---------- */}
          <section className={s.hero} aria-labelledby="launch-name">
            <span className={s.ghost} data-ghost aria-hidden="true">{l.name}</span>
            <div className={s.heroCopy}>
              <nav className={s.crumbs} aria-label="Breadcrumb" data-rise>
                <ol>
                  <li><a href="/">Home</a></li>
                  <li><a href={LAUNCHES_ANCHOR}>Sybrid launches</a></li>
                  <li aria-current="page">{l.name}</li>
                </ol>
              </nav>
              <div className={s.eyebrow} data-rise>
                <span className={s.badge}><Image src={SYBRID.logo} alt="Sybrid" sizes="96px" priority /></span>
                <span>Launch {pad(i + 1)} / {pad(total)}</span>
                <span>{l.kind}</span>
              </div>
              <h1 id="launch-name" className={s.name} data-split>{l.name}</h1>
              <p className={s.headline} data-rise>{l.headline}</p>
              <p className={s.summary} data-rise>{l.summary}</p>
              <div className={s.acts} data-rise>
                <Button href="#up-close" icon="down">See it up close</Button>
                <Button href={LAUNCHES_ANCHOR} variant="text" icon="right">All Sybrid launches</Button>
              </div>
            </div>
            <div className={s.stage} data-stage>
              <figure className={s.plinth} data-plinth>
                <Image src={l.image} alt={l.alt} fill priority sizes="(max-width: 900px) 92vw, 54vw" quality={80} placeholder="blur" />
              </figure>
            </div>
            <dl className={s.facts}>
              {l.facts.map((f) => (
                <div key={f.k} className={s.fact} data-fact>
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ---------- II · About ---------- */}
          <section id="about" className={s.about} aria-labelledby="about-title">
            <div className={s.aboutHead}>
              <p className={s.kicker}><span>II</span>About the launch</p>
              <h2 id="about-title" className={s.h2}>What {l.name} is</h2>
            </div>
            <div className={s.aboutBody}>
              {l.intro.map((p, n) => <p key={n} className={n ? s.para : s.paraLead} data-para>{p}</p>)}
              <h3 className={s.h3}>{l.modulesTitle}</h3>
              <ol className={s.modules}>
                {l.modules.map((m) => (
                  <li key={m.code} className={s.module} data-module>
                    <p className={s.code}>{m.code}</p>
                    <h4 className={s.moduleName}>{m.name}</h4>
                    <p className={s.moduleText}>{m.text}</p>
                    <ul className={s.items}>{m.items.map((it) => <li key={it}>{it}</li>)}</ul>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* ---------- III · Up close ---------- */}
          <section id="up-close" className={s.close} aria-labelledby="close-title">
            <header className={s.closeHead}>
              <p className={s.kicker}><span>III</span>Up close</p>
              <h2 id="close-title" className={s.h2}>{l.name}, in detail</h2>
            </header>
            {/* the complete visual, full width at its own 16:10 — nothing cropped */}
            <figure className={s.frame} data-frame>
              <span className={s.frameIn}>
                <Image src={l.image} alt={l.alt} fill sizes="(max-width: 900px) 94vw, 88vw" quality={90} placeholder="blur" />
              </span>
              <figcaption className={s.frameCap}><span>{l.name}</span>{l.kind}</figcaption>
            </figure>
            <div className={s.why}>
              <h3 className={s.h3}>Why it matters</h3>
              <ol className={s.reasons}>
                {l.reasons.map((r, n) => <li key={r} data-reason><span>{pad(n + 1)}</span>{r}</li>)}
              </ol>
            </div>
          </section>

          {/* ---------- IV · Next ---------- */}
          <section className={s.more} aria-labelledby="more-title">
            <header className={s.moreHead}>
              <p className={s.kicker}><span>IV</span>The Sybrid line-up</p>
              <h2 id="more-title" className={s.moreTitle}>One launch of five. <em>See what else Sybrid has built.</em></h2>
            </header>
            <a href={next.path} className={s.next} style={{ "--tone": next.tone }} data-next>
              <span className={s.nextShot}><Image src={next.image} alt="" fill sizes="(max-width: 900px) 92vw, 50vw" quality={75} /></span>
              <span className={s.nextCopy}>
                <span className={s.nextKick}>Next launch · {next.kind}</span>
                <span className={s.nextName}>{next.name}</span>
                <span className={s.nextLine}>{next.headline}</span>
                <span className={s.nextGo} aria-hidden="true">→</span>
              </span>
            </a>
            <ul className={s.others}>
              {others.map((o) => (
                <li key={o.slug}>
                  <a href={o.path} className={s.other} style={{ "--tone": o.tone }}>
                    <span className={s.otherThumb} aria-hidden="true"><Image src={o.image} alt="" fill sizes="120px" /></span>
                    <span className={s.otherName}>{o.name}</span>
                    <span className={s.otherKind}>{o.kind}</span>
                    <span className={s.otherGo} aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className={s.moreActs}>
              <Button href={LAUNCHES_ANCHOR} icon="right">Back to Sybrid launches</Button>
              <StartButton variant="text">Start a project</StartButton>
            </div>
          </section>
        </div>
        <LaunchMotion />
        <ScrollSync />
      </PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(l)) }} />
    </>
  );
}

export function launchMetadata(l) {
  const { title, description } = l.seo;
  const images = [{ url: l.image.src, width: l.image.width, height: l.image.height, alt: l.alt }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: l.path },
    robots: ROBOTS,
    openGraph: { type: "website", url: l.path, title, description, siteName: SITE.name, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((x) => x.url) },
  };
}

// Structured data: internal URLs only (Sybrid is named, never linked)
function jsonLd(l) {
  const url = `${SITE.url}${l.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: l.seo.title,
        description: l.seo.description,
        url,
        isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
            { "@type": "ListItem", position: 2, name: "Sybrid launches", item: `${SITE.url}${LAUNCHES_ANCHOR}` },
            { "@type": "ListItem", position: 3, name: l.name, item: url },
          ],
        },
        mainEntity: {
          "@type": "SoftwareApplication",
          name: l.name,
          applicationCategory: "BusinessApplication",
          description: l.summary,
          image: `${SITE.url}${l.image.src}`,
          brand: { "@type": "Brand", name: SYBRID.name },
          url,
        },
      },
    ],
  };
}
