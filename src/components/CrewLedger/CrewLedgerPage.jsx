import Image from "next/image";
import PageShell from "@/components/Common/PageShell";
import ScrollSync from "@/components/Common/ScrollSync";
import Button from "@/components/Common/Button";
import { StartButton } from "@/components/Common/CtaButtons";
import { SITE } from "@/data/site";
import { ROBOTS } from "@/config/site";
import { NEXTAPP } from "@/data/nextapp";
import { CREW_LEDGER, SCREENS } from "@/data/crew-ledger";
import { LedgerMark, CrewLedgerLogo } from "./Mark";
import CrewLedgerMotion from "./CrewLedgerMotion";
import s from "./CrewLedger.module.css";

const pad = (n) => String(n).padStart(2, "0");
// a phone shows 440 × 956 of a screen; a longer screen scrolls inside it (by this share of its own height)
const PHONE_H = 1912;
const travel = (sc) => `${Math.max(0, (1 - PHONE_H / sc.height) * 100).toFixed(2)}%`;

// A device: a screen (shown from its top) in a slim graphite body. `scroll` lets a long screen run.
function Phone({ id, className = "", sizes, priority = false, loading, ...rest }) {
  const sc = SCREENS[id];
  return (
    <figure className={`${s.phone} ${className}`} style={{ "--travel": travel(sc) }} {...rest}>
      <span className={s.phoneGlass}>
        <Image className={s.phoneShot} src={sc.src} width={sc.width} height={sc.height} alt={sc.alt} sizes={sizes} priority={priority} loading={loading} data-phone-shot />
      </span>
    </figure>
  );
}

// The ledger tick: the check of the logo's mark, drawn as a stroke (scroll draws it in)
const Tick = ({ className }) => (
  <svg className={className} viewBox="0 0 40 30" aria-hidden="true" focusable="false">
    <path d="M3 16 13 26 37 3" fill="none" stroke="currentColor" strokeWidth="5" pathLength="1" data-draw />
  </svg>
);

/**
 * /nextapp/crew-ledger: NextApp's fifth project, CREW LEDGER, a multi-role operations platform for
 * renewable energy. Its own world rather than NextApp's: the deep navy and cobalt of the app, the blue of
 * its logo, the app's silk-white surfaces, and the logo's check as the motif. The ruled lines of a ledger
 * set the grid. Six movements:
 *   A Hero          — the line in three ruled entries, each ticked; three real screens in a fan
 *   B The platform  — one statement that lights as it is read; three outcomes entered in a ledger
 *   C Four roles    — four ledger columns, each a role with its own screen (hover scrolls the screen)
 *   D Capabilities  — six entries; one sticky phone changes screen with the entry being read (desktop)
 *   E The interface — a wall of real screens, one column per role, drifting at their own speeds
 *   F Close         — the turbines under navy, the mark, and the way back to NextApp's work
 * Server-rendered; CrewLedgerMotion is the only client code.
 */
export default function CrewLedgerPage() {
  const { hero, overview, roles, capabilities, showcase, close } = CREW_LEDGER;

  return (
    <>
      <PageShell current={NEXTAPP.path}>
        <div className={s.page} data-crew>
          {/* ---------- A · Hero ---------- */}
          <section className={s.hero} aria-labelledby="cl-title" data-hero>
            <div className={s.heroRules} aria-hidden="true" />
            <LedgerMark className={s.heroWatermark} />
            <div className={s.heroCopy} data-hero-copy>
              <nav className={s.crumbs} aria-label="Breadcrumb">
                <ol>
                  <li><a href="/">Home</a></li>
                  <li><a href={NEXTAPP.path}>NextApp</a></li>
                  <li aria-current="page">Crew Ledger</li>
                </ol>
              </nav>
              <CrewLedgerLogo tone="dark" styles={s} className={s.heroLogo} />
              <p className={s.eyebrow}>{hero.eyebrow}</p>
              <h1 id="cl-title" className={s.title}>
                <span className="lm-sr-only">Crew Ledger: </span>
                {hero.lines.map((l, n) => (
                  <span key={l} className={`${s.entry} ${n === hero.lines.length - 1 ? s.entryLast : ""}`} style={{ "--i": n }}>
                    <span className={s.entryText}>{l}</span>
                    <Tick className={s.entryTick} />
                  </span>
                ))}
              </h1>
              <p className={s.intro}>{hero.intro}</p>
              <div className={s.actions}>
                <Button href="#cl-roles" icon="down">Explore the platform</Button>
                <Button href={CREW_LEDGER.portfolio} variant="text" icon="right" className={s.textBtn}>NextApp portfolio</Button>
              </div>
            </div>
            <div className={s.heroStage} aria-label="Crew Ledger screens" role="group">
              {hero.screens.map((id, n) => (
                // position (CSS) > scroll depth (GSAP) > entrance (CSS): one transform per element
                <div key={id} className={`${s.heroPhone} ${s[`heroPhone${n}`]}`}>
                  <div data-hero-phone={n}>
                    <Phone id={id} sizes="(max-width: 900px) 46vw, 300px" priority={n === 1} className={n === 1 ? s.phoneRun : ""} />
                  </div>
                </div>
              ))}
            </div>
            <dl className={s.meta}>
              {hero.meta.map((m) => <div key={m.k}><dt>{m.k}</dt><dd>{m.v}</dd></div>)}
            </dl>
          </section>

          {/* ---------- B · The platform ---------- */}
          <section className={s.overview} aria-labelledby="cl-overview" style={{ "--silk": `url(${CREW_LEDGER.silk})` }}>
            <div className={s.overviewHead}>
              <p className={s.kicker}><LedgerMark className={s.kickerMark} />{overview.kicker}</p>
              <h2 id="cl-overview" className={s.statement} data-statement>{overview.statement}</h2>
            </div>
            <div className={s.overviewBody}>
              {overview.body.map((p) => <p key={p}>{p}</p>)}
            </div>
            <ol className={s.ledger} aria-label="What Crew Ledger improves">
              {overview.outcomes.map((o, n) => (
                <li key={o.k} className={s.ledgerRow} data-ledger-row>
                  <span className={s.ledgerNo}>{pad(n + 1)}</span>
                  <h3 className={s.ledgerName}>{o.k}</h3>
                  <p className={s.ledgerText}>{o.v}</p>
                  <Tick className={s.ledgerTick} />
                </li>
              ))}
            </ol>
          </section>

          {/* ---------- C · Four roles ---------- */}
          <section id="cl-roles" className={s.roles} aria-labelledby="cl-roles-title">
            <header className={s.sectionHead}>
              <p className={s.kicker}><LedgerMark className={s.kickerMark} />{roles.kicker}</p>
              <h2 id="cl-roles-title" className={s.h2}>{roles.title}</h2>
            </header>
            <ol className={s.roleGrid}>
              {roles.items.map((r, n) => (
                <li key={r.name} className={s.role} data-role>
                  <div className={s.roleTop}>
                    <span className={s.roleNo}>{pad(n + 1)}</span>
                    <h3 className={s.roleName}>{r.name}</h3>
                  </div>
                  <Phone id={r.screen} className={s.rolePhone} sizes="(max-width: 700px) 64vw, (max-width: 1100px) 34vw, 22vw" />
                  <p className={s.roleLine}>{r.line}</p>
                  <ul className={s.tags} aria-label={`${r.name}: in the app`}>
                    {r.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------- D · Core capabilities ---------- */}
          <section className={s.caps} aria-labelledby="cl-caps" data-caps>
            <header className={s.sectionHead}>
              <p className={`${s.kicker} ${s.kickerLight}`}><LedgerMark className={s.kickerMark} />{capabilities.kicker}</p>
              <h2 id="cl-caps" className={s.h2}>{capabilities.title}</h2>
            </header>
            <div className={s.capsBody}>
              <ol className={s.capList}>
                {capabilities.items.map((c, n) => (
                  <li key={c.name} className={s.cap} data-cap={n}>
                    <span className={s.capNo}>{pad(n + 1)}</span>
                    <div className={s.capCopy}>
                      <h3 className={s.capName}>{c.name}</h3>
                      <p className={s.capText}>{c.text}</p>
                    </div>
                    {/* phones and tablets: each capability carries its own screen */}
                    <Phone id={c.screen} className={s.capPhoneInline} sizes="(max-width: 900px) 62vw, 1px" loading="lazy" />
                  </li>
                ))}
              </ol>
              {/* desktop: one phone holds still while its screen changes with the capability being read */}
              <div className={s.capStage} aria-hidden="true">
                <div className={s.capSticky}>
                  <div className={s.capDevice}>
                    {capabilities.items.map((c, n) => (
                      <Phone key={c.name} id={c.screen} className={`${s.capPhone} ${n === 0 ? s.capPhoneOn : ""}`} sizes="(max-width: 900px) 1px, 340px" loading="lazy" data-cap-phone={n} />
                    ))}
                  </div>
                  <p className={s.capCount}><span data-cap-count>01</span> / {pad(capabilities.items.length)}</p>
                </div>
              </div>
            </div>
          </section>

          {/* ---------- E · The interface ---------- */}
          <section className={s.wall} aria-labelledby="cl-wall" data-wall>
            <header className={`${s.sectionHead} ${s.wallHead}`}>
              <p className={`${s.kicker} ${s.kickerLight}`}><LedgerMark className={s.kickerMark} />{showcase.kicker}</p>
              <h2 id="cl-wall" className={s.h2}>{showcase.title}</h2>
              <p className={s.wallLead}>{showcase.lead}</p>
            </header>
            <div className={s.wallFrame}>
              <div className={s.wallGrid}>
                {showcase.columns.map((col, n) => (
                  <div key={col.role} className={s.wallCol} data-wall-col={n}>
                    <p className={s.wallRole}><span>{pad(n + 1)}</span>{col.role}</p>
                    {col.screens.map((id) => {
                      const sc = SCREENS[id];
                      return (
                        <figure key={id} className={s.wallShot}>
                          <Image src={sc.src} width={sc.width} height={sc.height} alt={sc.alt} sizes="(max-width: 700px) 44vw, (max-width: 1100px) 23vw, 300px" loading="lazy" />
                        </figure>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ---------- F · Close ---------- */}
          <section className={s.close} aria-labelledby="cl-close" data-close>
            <div className={s.closePhoto} aria-hidden="true" data-close-photo>
              <Image src={CREW_LEDGER.photo.src} alt="" fill sizes="100vw" loading="lazy" />
            </div>
            <LedgerMark className={s.closeMark} />
            <div className={s.closeCopy}>
              <p className={`${s.kicker} ${s.kickerLight}`}><LedgerMark className={s.kickerMark} />{close.kicker}</p>
              <h2 id="cl-close" className={s.closeTitle} data-close-title>{close.title.map((l) => <span key={l}>{l} </span>)}</h2>
              <p className={s.closeLine}>{close.line}</p>
              <div className={s.actions} data-close-rise>
                <Button href={CREW_LEDGER.portfolio} icon="right">Back to NextApp portfolio</Button>
                <StartButton variant="outline" icon="right">Start your project</StartButton>
              </div>
            </div>
            <div className={s.closeFoot}>
              <CrewLedgerLogo tone="dark" styles={s} className={s.closeLogo} />
              <p>Project {CREW_LEDGER.number} of 05 · <a href={NEXTAPP.path}>NextApp</a></p>
            </div>
          </section>
        </div>
        <CrewLedgerMotion />
        <ScrollSync />
      </PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
    </>
  );
}

export function crewLedgerMetadata() {
  const { title, description } = CREW_LEDGER.seo;
  const images = [CREW_LEDGER.share];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: CREW_LEDGER.path },
    robots: ROBOTS,
    openGraph: { type: "article", url: CREW_LEDGER.path, title, description, siteName: SITE.name, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((x) => x.url) },
  };
}

// Structured data: this page as a creative work by NextApp, with its breadcrumb (internal URLs only)
function jsonLd() {
  const url = `${SITE.url}${CREW_LEDGER.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: CREW_LEDGER.seo.title,
        description: CREW_LEDGER.seo.description,
        url,
        isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
            { "@type": "ListItem", position: 2, name: "NextApp", item: `${SITE.url}${NEXTAPP.path}` },
            { "@type": "ListItem", position: 3, name: "Crew Ledger", item: url },
          ],
        },
        about: {
          "@type": "SoftwareApplication",
          name: "Crew Ledger",
          applicationCategory: "BusinessApplication",
          description: CREW_LEDGER.overview.statement,
          creator: { "@type": "Organization", name: "NextApp", url: `${SITE.url}${NEXTAPP.path}` },
        },
      },
    ],
  };
}
