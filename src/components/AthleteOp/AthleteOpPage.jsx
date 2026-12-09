import Image from "next/image";
import PageShell from "@/components/Common/PageShell";
import ScrollSync from "@/components/Common/ScrollSync";
import Button from "@/components/Common/Button";
import { StartButton } from "@/components/Common/CtaButtons";
import { SITE } from "@/data/site";
import { ROBOTS } from "@/config/site";
import { NEXTAPP } from "@/data/nextapp";
import { ATHLETEOP, AO_SCREENS } from "@/data/athleteop";
import AthleteOpMotion from "./AthleteOpMotion";
import s from "./AthleteOp.module.css";

const pad = (n) => String(n).padStart(2, "0");

// A phone: a black body with a gold rim, like the app's own cards
function Phone({ shot, className = "", sizes, priority = false, ...rest }) {
  return (
    <figure className={`${s.phone} ${className}`} {...rest}>
      <span className={s.glass}>
        <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes={sizes} priority={priority} />
      </span>
    </figure>
  );
}

// The target from the app's mark: rings and crosshair ticks. Decorative; its rings turn (transform only).
const Reticle = ({ className = "" }) => (
  <svg className={`${s.reticle} ${className}`} viewBox="0 0 400 400" aria-hidden="true" focusable="false">
    <g className={s.ringSlow}><circle cx="200" cy="200" r="190" /><path d="M200 2v28M200 370v28M2 200h28M370 200h28" /></g>
    <g className={s.ringFast}><circle cx="200" cy="200" r="140" strokeDasharray="4 10" /></g>
    <circle cx="200" cy="200" r="96" />
    <path d="M200 76v40M200 284v40M76 200h40M284 200h40" />
  </svg>
);

/**
 * /nextapp/athleteop: NextApp's ATHLETEOP (the AthleteOpCenter app). Its own world: the app's near-black
 * and its gold, the target of its mark, scoreboard numerals. Hard-edged and fast, where LOVE ON LIFE is
 * soft and YESTABLE is quiet. Six movements:
 *   A Hero      — the mark in its target, the home screen, the app's line
 *   B The build — the seven-step setup as a deck: each answer is thrown off the stack (pinned, desktop)
 *   C Workout   — the day's session, with its swaps, form cues, 3RM test and summary converging on it
 *   D Fuel      — the day's macros counting up beside the meal guide, the log and the eating windows
 *   E Record    — the PR board as a scoreboard, the consistency ring, the stats
 *   F Season + close — Game Day, calendar, skills plans and arm care; "Unlock your training command center"
 * Server-rendered; AthleteOpMotion is the only client code.
 */
export default function AthleteOpPage() {
  const { hero, build, workout, fuel, record, season, close } = ATHLETEOP;

  return (
    <>
      <PageShell current={NEXTAPP.path}>
        <div className={s.page} data-ao>
          {/* ---------- A · Hero ---------- */}
          <section className={s.hero} aria-labelledby="ao-title" data-hero>
            <div className={s.heroGrid} aria-hidden="true" />
            <div className={s.heroCopy} data-hero-copy>
              <nav className={s.crumbs} aria-label="Breadcrumb">
                <ol>
                  <li><a href="/">Home</a></li>
                  <li><a href={NEXTAPP.path}>NextApp</a></li>
                  <li aria-current="page">ATHLETEOP</li>
                </ol>
              </nav>
              <p className={s.eyebrow}><span>{hero.eyebrow}</span><span className={s.gold}>{hero.tag}</span></p>
              <h1 id="ao-title" className={s.title}>
                <span className="lm-sr-only">ATHLETEOP: </span>
                {hero.title.map((l, n) => (
                  <span key={l} className={`${s.titleLine} ${n % 2 ? s.titleGold : ""}`} style={{ "--i": n }}><span>{l}</span></span>
                ))}
              </h1>
              <p className={s.intro}>{hero.intro}</p>
              <div className={s.actions}>
                <Button href="#ao-build" icon="down">See the build</Button>
                <Button href={ATHLETEOP.portfolio} variant="text" icon="right">NextApp portfolio</Button>
              </div>
            </div>
            <div className={s.heroStage}>
              <Reticle className={s.heroReticle} />
              <Image className={s.heroIcon} src={ATHLETEOP.icon.src} width={ATHLETEOP.icon.width} height={ATHLETEOP.icon.height} alt="The AthleteOpCenter app icon" sizes="180px" priority data-hero-icon />
              <div className={s.heroPhone} data-hero-phone>
                <Phone shot={AO_SCREENS.home} sizes="(max-width: 900px) 60vw, 320px" priority />
              </div>
            </div>
            <dl className={s.meta}>
              {hero.meta.map((m) => <div key={m.k}><dt>{m.k}</dt><dd>{m.v}</dd></div>)}
            </dl>
          </section>

          {/* ---------- B · The build ---------- */}
          <section id="ao-build" className={s.build} aria-labelledby="ao-build-title" data-build>
            <div className={s.buildInner}>
              <header className={s.buildHead}>
                <p className={s.kicker}><span className={s.tick} />{build.kicker}</p>
                <h2 id="ao-build-title" className={s.h2}>{build.title}</h2>
                <p className={s.lead}>{build.lead}</p>
                <div className={s.segments} aria-hidden="true">
                  {build.cards.map((c) => <span key={c.key}><i data-seg /></span>)}
                </div>
              </header>
              <ol className={s.deck} data-deck>
                {build.cards.map((c, n) => (
                  <li key={c.key} className={s.card} style={{ "--n": n, zIndex: build.cards.length - n }} data-card={n}>
                    <Phone shot={AO_SCREENS[c.key]} className={s.cardPhone} sizes="(max-width: 900px) 62vw, 300px" />
                  </li>
                ))}
              </ol>
              <ol className={s.answers}>
                {build.cards.map((c, n) => (
                  <li key={c.key} className={s.answer} data-answer={n}>
                    <span className={s.answerNo}>{pad(n + 1)}</span>
                    <h3 className={s.answerName}>{c.label}</h3>
                    <p className={s.answerNote}>{c.note}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* ---------- C · Today's workout ---------- */}
          <section className={s.workout} aria-labelledby="ao-workout" data-workout>
            <p className={s.timer} aria-hidden="true" data-timer>{workout.timer}</p>
            <header className={s.head}>
              <p className={s.kicker}><span className={s.tick} />{workout.kicker}</p>
              <h2 id="ao-workout" className={s.h2}>{workout.title}</h2>
              <p className={s.lead}>{workout.lead}</p>
            </header>
            <div className={s.arena}>
              <div className={s.arenaCenter} data-arena-center>
                <Phone shot={AO_SCREENS.workout} sizes="(max-width: 900px) 70vw, 340px" />
              </div>
              {workout.sides.map((w, n) => (
                <figure key={w.key} className={`${s.sat} ${s[`sat_${n}`]}`} data-sat={n}>
                  <Phone shot={AO_SCREENS[w.key]} className={s.satPhone} sizes="(max-width: 900px) 42vw, 220px" />
                  <figcaption><strong>{w.name}</strong>{w.note}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* ---------- D · Fuel ---------- */}
          <section className={s.fuel} aria-labelledby="ao-fuel" data-fuel>
            <div className={s.fuelCopy}>
              <header className={s.head}>
                <p className={s.kicker}><span className={s.tick} />{fuel.kicker}</p>
                <h2 id="ao-fuel" className={s.h2}>{fuel.title}</h2>
                <p className={s.lead}>{fuel.lead}</p>
              </header>
              <dl className={s.macros}>
                {fuel.macros.map((m) => (
                  <div key={m.k}>
                    <dt>{m.k}</dt>
                    <dd><span data-count={m.v}>{m.v.toLocaleString("en-US")}</span><small>{m.unit}</small></dd>
                  </div>
                ))}
              </dl>
              <p className={s.macroNote}>{fuel.macroNote}</p>
              <ol className={s.windows}>
                {fuel.windows.map((w) => <li key={w.k} data-window><strong>{w.k}</strong><span>{w.v}</span></li>)}
              </ol>
            </div>
            <div className={s.fuelPhones}>
              {fuel.screens.map((k, n) => (
                <div key={k} className={`${s.fuelPhone} ${s[`fuelPhone_${n}`]}`} data-fuel-phone={n}>
                  <Phone shot={AO_SCREENS[k]} sizes="(max-width: 900px) 30vw, 240px" />
                </div>
              ))}
            </div>
          </section>

          {/* ---------- E · Record ---------- */}
          <section className={s.record} aria-labelledby="ao-record" data-record>
            <header className={s.head}>
              <p className={s.kicker}><span className={s.tick} />{record.kicker}</p>
              <h2 id="ao-record" className={s.h2}>{record.title}</h2>
            </header>
            <ul className={s.board} aria-label="Personal records from the app's PR board">
              {record.prs.map((p) => (
                <li key={p.lift} data-pr>
                  <span className={s.prLift}>{p.lift}</span>
                  <span className={s.prValue}>{p.v}<small>lb</small></span>
                  <span className={s.prNote}>{p.note}</span>
                </li>
              ))}
            </ul>
            <div className={s.recordRow}>
              {record.screens.map((k, n) => (
                <div key={k} className={s.recordPhone} data-record-phone={n}>
                  <Phone shot={AO_SCREENS[k]} sizes="(max-width: 900px) 44vw, 260px" />
                </div>
              ))}
              <div className={s.ring} aria-hidden="true">
                <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" /><circle cx="60" cy="60" r="52" pathLength="100" data-ring style={{ "--p": record.consistency }} /></svg>
                <span><b>{record.consistency}%</b>Consistency</span>
              </div>
            </div>
          </section>

          {/* ---------- F · Season ---------- */}
          <section className={s.season} aria-labelledby="ao-season">
            <header className={s.head}>
              <p className={s.kicker}><span className={s.tick} />{season.kicker}</p>
              <h2 id="ao-season" className={s.h2}>{season.title}</h2>
            </header>
            <ul className={s.tiles}>
              {season.tiles.map((t, n) => (
                <li key={t.key} className={s.tile} data-tile>
                  <div className={s.tileText}>
                    <span className={s.tileNo}>{pad(n + 1)}</span>
                    <h3 className={s.tileName}>{t.name}</h3>
                    <p className={s.tileNote}>{t.note}</p>
                  </div>
                  <div className={s.tileShot}>
                    <Phone shot={AO_SCREENS[t.key]} sizes="(max-width: 900px) 60vw, 240px" />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* ---------- Close ---------- */}
          <section className={s.close} aria-labelledby="ao-close" data-close>
            <div className={s.closeMark} data-close-mark>
              <Reticle className={s.closeReticle} />
              <Image className={s.closeLogo} src={ATHLETEOP.mark.src} width={ATHLETEOP.mark.width} height={ATHLETEOP.mark.height} alt="" sizes="200px" />
            </div>
            <h2 id="ao-close" className={s.closeTitle} data-close-title>
              {close.title.map((l, n) => <span key={l} className={n ? s.gold : ""}>{l} </span>)}
            </h2>
            <Image className={s.closeWord} src={ATHLETEOP.word.src} width={ATHLETEOP.word.width} height={ATHLETEOP.word.height} alt="AthleteOpCenter — Your training command center" sizes="320px" />
            <p className={s.closeLine}>{close.line}</p>
            <div className={s.actions} data-close-rise>
              <Button href={ATHLETEOP.portfolio} icon="right">Back to NextApp portfolio</Button>
              <StartButton variant="outline" icon="right">Start your project</StartButton>
            </div>
            <p className={s.closeFoot}>Project {ATHLETEOP.number} of 05 · <a href={NEXTAPP.path}>NextApp</a></p>
          </section>
        </div>
        <AthleteOpMotion />
        <ScrollSync />
      </PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
    </>
  );
}

export function athleteOpMetadata() {
  const { title, description } = ATHLETEOP.seo;
  const images = [ATHLETEOP.share];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: ATHLETEOP.path },
    robots: ROBOTS,
    openGraph: { type: "article", url: ATHLETEOP.path, title, description, siteName: SITE.name, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((x) => x.url) },
  };
}

function jsonLd() {
  const url = `${SITE.url}${ATHLETEOP.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: ATHLETEOP.seo.title,
        description: ATHLETEOP.seo.description,
        url,
        isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
            { "@type": "ListItem", position: 2, name: "NextApp", item: `${SITE.url}${NEXTAPP.path}` },
            { "@type": "ListItem", position: 3, name: "ATHLETEOP", item: url },
          ],
        },
        about: {
          "@type": "SoftwareApplication",
          name: "AthleteOpCenter",
          applicationCategory: "SportsApplication",
          description: ATHLETEOP.hero.intro,
          creator: { "@type": "Organization", name: "NextApp", url: `${SITE.url}${NEXTAPP.path}` },
        },
      },
    ],
  };
}
