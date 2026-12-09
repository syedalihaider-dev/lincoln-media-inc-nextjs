import Image from "next/image";
import PageShell from "@/components/Common/PageShell";
import ScrollSync from "@/components/Common/ScrollSync";
import Button from "@/components/Common/Button";
import { StartButton } from "@/components/Common/CtaButtons";
import { SITE } from "@/data/site";
import { ROBOTS } from "@/config/site";
import { NEXTAPP } from "@/data/nextapp";
import { COMPANIES } from "@/data/companies";
import NextAppMotion from "./NextAppMotion";
import s from "./NextApp.module.css";

const pad = (n) => String(n).padStart(2, "0");

// NextApp's arrow: a solid chevron with a notch at its back, as in the logo's mark
function Chevron({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <polygon points="0,0 100,50 0,100 26,50" />
    </svg>
  );
}

/**
 * /nextapp — NextApp, built from its own identity: light grey, graphite and signal red; the diagonal
 * slabs of its brand artwork; its forward chevron; its line set in black label boxes. Five movements and the selected work:
 *   01 Launch      — the slabs cut in on the diagonal; the brand's line types itself into label boxes
 *   02 What it is  — one sentence that lights word by word as you read it, then three principles
 *   03 What it builds — four chevron bands that shoot in from the left, a staircase pointing forward
 *      Selected work  — three projects, each screen opened by a red chevron sweeping forward
 *   04 How it works   — six steps on one track (pinned, desktop); a red chevron runs the progress rail
 *   05 Ecosystem + close — the three companies as a chain of chevrons; one way forward
 * Server-rendered; NextAppMotion is the only client code. Every link stays on this site.
 */
export default function NextAppPage() {
  const { hero, about, capabilities, work, process, close } = NEXTAPP;

  return (
    <>
      <PageShell current={NEXTAPP.path} solidHeader>
        <div className={s.page} data-nextapp>
          {/* ---------- 01 · Launch ---------- */}
          <section className={s.hero} aria-labelledby="nx-title" data-hero>
            <div className={s.slabs} aria-hidden="true">
              <span className={`${s.slab} ${s.slabBlack}`} data-slab="0.5" />
              <span className={`${s.slab} ${s.slabRed}`} data-slab="1.4" />
              <span className={`${s.slab} ${s.slabLine}`} data-slab="1" />
              <span className={`${s.slab} ${s.slabInk}`} data-slab="0.8" />
            </div>
            <div className={s.heroCopy} data-hero-copy>
              <nav className={s.crumbs} aria-label="Breadcrumb">
                <ol>
                  <li><a href="/">Home</a></li>
                  <li><a href="/#about">Partners</a></li>
                  <li aria-current="page">NextApp</li>
                </ol>
              </nav>
              <Image className={s.logo} src={NEXTAPP.logo.src} width={NEXTAPP.logo.width} height={NEXTAPP.logo.height} alt="NextApp logo" sizes="(max-width: 640px) 60vw, 360px" priority />
              <h1 id="nx-title" className={s.title}>
                <span className="lm-sr-only">NextApp: </span>
                {hero.lines.map((l, n) => (
                  <span key={l} className={`${s.label} ${n === hero.lines.length - 1 ? s.labelRed : ""}`} style={{ "--i": n }}>
                    <span className={s.labelFill} aria-hidden="true" />
                    <span className={s.labelText}>{l}</span>
                  </span>
                ))}
              </h1>
              <p className={s.intro}>{hero.intro}</p>
              <div className={s.actions}>
                <StartButton icon="right">Start your app project</StartButton>
                <Button href="#process" variant="text" icon="down" className={s.textBtn}>How it works</Button>
              </div>
            </div>
            <dl className={s.meta}>
              {hero.meta.map((m) => <div key={m.k}><dt>{m.k}</dt><dd>{m.v}</dd></div>)}
            </dl>
          </section>

          {/* ---------- 02 · What NextApp is ---------- */}
          <section className={s.about} aria-labelledby="nx-about">
            <p className={s.kicker}><Chevron className={s.kickerMark} />{about.kicker}</p>
            <h2 id="nx-about" className={s.statement} data-statement>{about.statement}</h2>
            <div className={s.aboutRow}>
              <p className={s.lead}>{about.lead}</p>
              <ul className={s.principles} aria-label="How NextApp works">
                {about.principles.map((p) => (
                  <li key={p} data-principle><Chevron className={s.principleMark} /><span>{p}</span></li>
                ))}
              </ul>
            </div>
          </section>

          {/* ---------- 03 · What NextApp builds — a staircase of chevron bands ---------- */}
          <section className={s.caps} aria-labelledby="nx-caps">
            <header className={s.capsHead}>
              <p className={`${s.kicker} ${s.kickerDark}`}><Chevron className={s.kickerMark} />{capabilities.kicker}</p>
              <h2 id="nx-caps" className={s.h2}>{capabilities.title}</h2>
            </header>
            <ol className={s.bands}>
              {capabilities.bands.map((b, n) => (
                <li key={b.name} className={s.band} data-band>
                  <div className={s.bandBody}>
                    <span className={s.bandNo}>{pad(n + 1)}</span>
                    <h3 className={s.bandName}>{b.name}</h3>
                    <ul className={s.chips}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------- Selected work — three screens, each opened by a chevron sweeping forward ---------- */}
          <section className={s.work} aria-labelledby="nx-work" data-work>
            <span className={s.workSlab} aria-hidden="true" />
            <header className={s.workHead}>
              <p className={`${s.kicker} ${s.kickerDark}`}><Chevron className={s.kickerMark} />{work.kicker}</p>
              <h2 id="nx-work" className={s.h2}>{work.title.map((l, n) => <span key={l} className={n ? s.workTitleRed : undefined}>{l} </span>)}</h2>
            </header>
            <ol className={s.works}>
              {work.items.map((w, n) => (
                <li key={w.slug} className={`${s.workItem} ${n % 2 ? s.workFlip : ""}`} data-work-item>
                  <div className={s.workMedia}>
                    <span className={s.workTab} aria-hidden="true"><Chevron className={s.workTabMark} />{pad(n + 1)}</span>
                    <figure className={s.workFrame} data-work-frame>
                      {w.href ? (
                        // a project with its own page: the screen opens it too (the button beside it is the keyboard way)
                        <a href={w.href} className={s.workShot} style={{ aspectRatio: `${w.image.width} / ${w.image.height}` }} tabIndex={-1}>
                          <Image src={w.image} alt={w.alt} fill sizes="(max-width: 1024px) 92vw, 58vw" placeholder="blur" />
                        </a>
                      ) : (
                        <span className={s.workShot} style={{ aspectRatio: `${w.image.width} / ${w.image.height}` }}>
                          <Image src={w.image} alt={w.alt} fill sizes="(max-width: 1024px) 92vw, 58vw" placeholder="blur" />
                        </span>
                      )}
                    </figure>
                  </div>
                  <div className={s.workCopy} data-work-copy>
                    <p className={s.workKind}>{w.kind}</p>
                    <h3 className={s.workName}>
                      <span className={s.workNameFill} data-work-fill aria-hidden="true" />
                      <span className={s.workNameText} data-work-name>{w.name}</span>
                    </h3>
                    <p className={s.workBrief}>{w.brief}</p>
                    <ul className={s.workChips} aria-label={`${w.name}: what's inside`}>
                      {w.features.split(" · ").map((f) => <li key={f}>{f}</li>)}
                    </ul>
                    {w.href && (
                      <div className={s.workMore} data-work-more>
                        <Button href={w.href} icon="right" aria-label={`View case study: ${w.name}`}>View case study</Button>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------- 04 · How it works — one track, six steps ---------- */}
          <section id="process" className={s.process} aria-labelledby="nx-process" data-process>
            <header className={s.processHead}>
              <p className={s.kicker}><Chevron className={s.kickerMark} />{process.kicker}</p>
              <h2 id="nx-process" className={s.h2}>{process.title}</h2>
            </header>
            <div className={s.rail} aria-hidden="true">
              <span className={s.railFill} data-rail-fill />
              <span className={s.railHead} data-rail-head><Chevron className={s.railMark} /></span>
            </div>
            <div className={s.viewport} data-viewport>
              <ol className={s.track} data-track>
                {process.steps.map((st, n) => (
                  <li key={st.name} className={s.step}>
                    <span className={s.stepNo}>{pad(n + 1)}</span>
                    <h3 className={s.stepName}>{st.name}</h3>
                    <p className={s.stepText}>{st.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* ---------- 05 · The ecosystem, and the way forward ---------- */}
          <section className={s.close} aria-labelledby="nx-close" data-close>
            <div className={s.closeSlabs} aria-hidden="true">
              <span className={`${s.slab} ${s.closeBlack}`} />
              <span className={`${s.slab} ${s.closeRed}`} />
            </div>
            <div className={s.closeCopy}>
              <p className={`${s.kicker} ${s.kickerDark}`}><Chevron className={s.kickerMark} />{close.kicker}</p>
              <h2 id="nx-close" className={s.closeTitle} data-close-title>{close.title.map((l) => <span key={l} className={s.closeLineBreak}>{l} </span>)}</h2>
              <p className={s.closeLine}>{close.line}</p>
              <div data-close-rise><StartButton icon="right">Start your app project</StartButton></div>
            </div>
            <ol className={s.chain} aria-label="The three companies of the Lincoln Media ecosystem">
              {COMPANIES.map((c, n) => {
                const here = c.href === NEXTAPP.path;
                const body = (
                  <>
                    <span className={s.linkNo}>{pad(n + 1)}</span>
                    <span className={s.linkName}>{c.name}</span>
                    <span className={s.linkRole}>{here ? "You are here" : c.role}</span>
                  </>
                );
                return (
                  <li key={c.key} className={`${s.link} ${here ? s.linkHere : ""}`} data-link>
                    {here ? <div className={s.linkInner} aria-current="page">{body}</div> : <a className={s.linkInner} href={c.href}>{body}</a>}
                  </li>
                );
              })}
            </ol>
          </section>
        </div>
        <NextAppMotion />
        <ScrollSync />
      </PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
    </>
  );
}

export function nextappMetadata() {
  const { title, description } = NEXTAPP.seo;
  const images = [NEXTAPP.share];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: NEXTAPP.path },
    robots: ROBOTS,
    openGraph: { type: "website", url: NEXTAPP.path, title, description, siteName: SITE.name, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((x) => x.url) },
  };
}

// Structured data: this page and the company it profiles — internal URLs only (no external company site)
function jsonLd() {
  const url = `${SITE.url}${NEXTAPP.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        name: NEXTAPP.seo.title,
        description: NEXTAPP.seo.description,
        url,
        isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
            { "@type": "ListItem", position: 2, name: "Partners", item: `${SITE.url}/#about` },
            { "@type": "ListItem", position: 3, name: "NextApp", item: url },
          ],
        },
        about: {
          "@type": "Organization",
          name: "NextApp",
          slogan: NEXTAPP.hero.lines.join(" "),
          description: NEXTAPP.hero.intro,
          address: [
            { "@type": "PostalAddress", addressLocality: "New York", addressRegion: "NY", addressCountry: "US" },
            { "@type": "PostalAddress", addressLocality: "Los Angeles", addressRegion: "CA", addressCountry: "US" },
          ],
        },
      },
    ],
  };
}
