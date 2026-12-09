import Image from "next/image";
import PageShell from "@/components/Common/PageShell";
import ScrollSync from "@/components/Common/ScrollSync";
import Button from "@/components/Common/Button";
import { StartButton } from "@/components/Common/CtaButtons";
import { SITE } from "@/data/site";
import { ROBOTS } from "@/config/site";
import { NEXTAPP } from "@/data/nextapp";
import { LOVE_ON_LIFE, LOL_SCREENS, LOL_CARDS, LOL_PHOTOS } from "@/data/love-on-life";
import LoveOnLifeMotion from "./LoveOnLifeMotion";
import s from "./LoveOnLife.module.css";

const pad = (n) => String(n).padStart(2, "0");

// The sparkle rays around LOVE ON LIFE's heart, drawn in CSS: a cyan-to-magenta wheel cut into thin
// spokes and a ring. Decorative; it turns slowly (transform only).
const Rays = ({ className = "" }) => <span className={`${s.rays} ${className}`} aria-hidden="true" />;

// A phone: a soft white body, the way the app itself looks: light, rounded, airy
function Phone({ shot, className = "", sizes, priority = false, ...rest }) {
  return (
    <figure className={`${s.phone} ${className}`} {...rest}>
      <span className={s.phoneGlass}>
        <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes={sizes} priority={priority} />
      </span>
    </figure>
  );
}

// The heart from the logo, as a list bullet
const Heart = () => (
  <svg className={s.heart} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" />
  </svg>
);

function Side({ side, tone, data }) {
  return (
    <article className={`${s.side} ${s[`side_${tone}`]}`} data-side={side}>
      <div className={s.sideCopy}>
        <p className={s.sideTag}>{pad(side + 1)}</p>
        <h3 className={s.sideName}>{data.name}</h3>
        <p className={s.sideLead}>{data.lead}</p>
        <ul className={s.points}>
          {data.points.map((p) => <li key={p}><Heart />{p}</li>)}
        </ul>
      </div>
      <div className={s.sidePhones}>
        {data.screens.map((k, n) => (
          <div key={k} className={`${s.sidePhone} ${s[`sidePhone_${n}`]}`} data-side-phone={n}>
            <Phone shot={LOL_SCREENS[k]} sizes="(max-width: 900px) 40vw, 240px" />
          </div>
        ))}
      </div>
    </article>
  );
}

/**
 * /nextapp/love-on-life: NextApp's LOVE ON LIFE, a hybrid social and event platform. Its own world,
 * taken from the app: the ice-white and blush of its screens, its magenta (#A71980, every "Join"), the
 * cyan of its tickets, the navy of its splash, and the heart with its sparkle of rays. Soft, rounded and
 * warm, where TTS is black and electric. Five movements:
 *   A Hero       — the app's own event cards fan out behind the phone, rays turning behind them
 *   B In its words — the FAQ's answer, lighting word by word as it is read
 *   C Two sides  — events & tickets beside community, drawn together as you scroll
 *   D The loop   — Discover, Decide, Book, Attend, Share: a track of screens that rides sideways (desktop)
 *   E Moments + close — the event photos the app is built around, and #powerloveslife on its navy
 * Server-rendered; LoveOnLifeMotion is the only client code.
 */
export default function LoveOnLifePage() {
  const { hero, about, sides, loop, moments } = LOVE_ON_LIFE;

  return (
    <>
      <PageShell current={NEXTAPP.path} solidHeader>
        <div className={s.page} data-lol>
          {/* ---------- A · Hero ---------- */}
          <section className={s.hero} aria-labelledby="lol-title" data-hero>
            <div className={s.heroWash} aria-hidden="true" />
            <div className={s.heroCopy} data-hero-copy>
              <nav className={s.crumbs} aria-label="Breadcrumb">
                <ol>
                  <li><a href="/">Home</a></li>
                  <li><a href={NEXTAPP.path}>NextApp</a></li>
                  <li aria-current="page">LOVE ON LIFE</li>
                </ol>
              </nav>
              <Image className={s.heroLogo} src={LOVE_ON_LIFE.logo.light.src} width={LOVE_ON_LIFE.logo.light.width} height={LOVE_ON_LIFE.logo.light.height} alt="LOVE-ON LIFE #powerloveslife" sizes="150px" priority />
              <p className={s.eyebrow}>
                <span>{hero.eyebrow}</span>
                <span className={s.hash}>{hero.tag}</span>
              </p>
              <h1 id="lol-title" className={s.title}>
                <span className="lm-sr-only">LOVE ON LIFE: </span>
                {hero.title.map((l, n) => (
                  <span key={l} className={`${s.titleLine} ${n === 1 ? s.titleGrad : ""}`} style={{ "--i": n }}><span>{l}</span></span>
                ))}
              </h1>
              <p className={s.intro}>{hero.intro}</p>
              <div className={`${s.actions} ${s.onLight}`}>
                <Button href="#lol-loop" icon="down">Follow the loop</Button>
                <Button href={LOVE_ON_LIFE.portfolio} variant="text" icon="right">NextApp portfolio</Button>
              </div>
            </div>

            <div className={s.heroStage}>
              <Rays className={s.heroRays} />
              <div className={s.fan} data-fan>
                {LOL_CARDS.map((c, n) => (
                  <div key={c.src} className={`${s.fanCard} ${s[`fanCard_${n}`]}`} data-fan-card={n}>
                    <Image src={c.src} width={c.width} height={c.height} alt={c.alt} sizes="(max-width: 900px) 40vw, 260px" priority={n === 0} />
                  </div>
                ))}
              </div>
              <div className={s.heroPhone} data-hero-phone>
                <Phone shot={LOL_SCREENS.nearYou} sizes="(max-width: 900px) 52vw, 300px" priority />
              </div>
            </div>

            <dl className={s.meta}>
              {hero.meta.map((m) => <div key={m.k}><dt>{m.k}</dt><dd>{m.v}</dd></div>)}
            </dl>
          </section>

          {/* ---------- B · In its own words ---------- */}
          <section className={s.about} aria-labelledby="lol-about">
            <p id="lol-about" className={s.kicker}><span className={s.kickerHeart}><Heart /></span>{about.kicker}</p>
            <blockquote className={s.quote}>
              <p data-quote>{about.quote}</p>
              <footer>{about.cite}</footer>
            </blockquote>
          </section>

          {/* ---------- C · Two sides ---------- */}
          <section className={s.sides} aria-labelledby="lol-sides" data-sides>
            <header className={s.head}>
              <p className={s.kicker}><span className={s.kickerHeart}><Heart /></span>{sides.kicker}</p>
              <h2 id="lol-sides" className={s.h2}>{sides.title}</h2>
            </header>
            <div className={s.sideRow}>
              <Side side={0} tone="magenta" data={sides.events} />
              <Side side={1} tone="cyan" data={sides.community} />
            </div>
          </section>

          {/* ---------- D · The engagement loop ---------- */}
          <section id="lol-loop" className={s.loop} aria-labelledby="lol-loop-title" data-loop>
            <div className={s.loopInner}>
              <header className={s.loopHead}>
                <p className={`${s.kicker} ${s.kickerOnDark}`}><span className={s.kickerHeart}><Heart /></span>{loop.kicker}</p>
                <h2 id="lol-loop-title" className={s.h2}>{loop.title}</h2>
              </header>
              <div className={s.loopViewport} data-loop-viewport>
                <ol className={s.loopTrack} data-loop-track>
                  {loop.steps.map((st, n) => (
                    <li key={st.key} className={s.loopStep} data-loop-step>
                      <Phone shot={LOL_SCREENS[st.key]} className={s.loopPhone} sizes="(max-width: 900px) 56vw, 260px" />
                      <div className={s.loopNote}>
                        <span className={s.loopNo}>{pad(n + 1)}</span>
                        <h3 className={s.loopName}>{st.name}</h3>
                        <p className={s.loopText}>{st.text}</p>
                      </div>
                    </li>
                  ))}
                  <li className={s.loopBack} aria-hidden="true">
                    <span className={s.loopBackArrow}>↺</span>
                    <span>And round again</span>
                  </li>
                </ol>
              </div>
              <div className={s.loopBar} aria-hidden="true"><span data-loop-bar /></div>
            </div>
          </section>

          {/* ---------- E · Moments ---------- */}
          <section className={s.moments} aria-labelledby="lol-moments">
            <header className={s.head}>
              <p className={s.kicker}><span className={s.kickerHeart}><Heart /></span>{moments.kicker}</p>
              <h2 id="lol-moments" className={s.h2}>{moments.title}</h2>
              <ul className={s.cats} aria-label="Event categories in LOVE ON LIFE">
                {moments.categories.map((c) => <li key={c} data-cat>{c}</li>)}
              </ul>
            </header>
            <div className={s.mosaic}>
              {moments.tiles.map((k, n) => {
                const p = LOL_PHOTOS[k];
                return (
                  <figure key={k} className={`${s.tile} ${s[`tile_${n}`]}`} data-tile={n % 3}>
                    <span className={s.tileInner} data-tile-inner>
                      <Image src={p.src} width={p.width} height={p.height} alt={p.alt} sizes="(max-width: 900px) 50vw, 34vw" />
                    </span>
                  </figure>
                );
              })}
            </div>
          </section>

          {/* ---------- Close ---------- */}
          <section className={s.close} aria-labelledby="lol-close" data-close>
            <Rays className={s.closeRays} />
            <div className={s.closeMark}>
              <Image className={s.closeLogo} src={LOVE_ON_LIFE.logo.dark.src} width={LOVE_ON_LIFE.logo.dark.width} height={LOVE_ON_LIFE.logo.dark.height} alt="LOVE-ON LIFE" sizes="240px" />
            </div>
            <h2 id="lol-close" className={s.closeTitle} data-close-title>{hero.tag}</h2>
            <p className={s.closeLine}>{LOVE_ON_LIFE.close.line}</p>
            <div className={`${s.actions} ${s.onDark}`} data-close-rise>
              <Button href={LOVE_ON_LIFE.portfolio} icon="right">Back to NextApp portfolio</Button>
              <StartButton variant="outline" icon="right">Start your project</StartButton>
            </div>
            <p className={s.closeFoot}>Project {LOVE_ON_LIFE.number} of 05 · <a href={NEXTAPP.path}>NextApp</a></p>
          </section>
        </div>
        <LoveOnLifeMotion />
        <ScrollSync />
      </PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
    </>
  );
}

export function loveOnLifeMetadata() {
  const { title, description } = LOVE_ON_LIFE.seo;
  const images = [LOVE_ON_LIFE.share];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: LOVE_ON_LIFE.path },
    robots: ROBOTS,
    openGraph: { type: "article", url: LOVE_ON_LIFE.path, title, description, siteName: SITE.name, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((x) => x.url) },
  };
}

function jsonLd() {
  const url = `${SITE.url}${LOVE_ON_LIFE.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: LOVE_ON_LIFE.seo.title,
        description: LOVE_ON_LIFE.seo.description,
        url,
        isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
            { "@type": "ListItem", position: 2, name: "NextApp", item: `${SITE.url}${NEXTAPP.path}` },
            { "@type": "ListItem", position: 3, name: "LOVE ON LIFE", item: url },
          ],
        },
        about: {
          "@type": "SoftwareApplication",
          name: "LOVE ON LIFE",
          applicationCategory: "SocialNetworkingApplication",
          description: LOVE_ON_LIFE.hero.intro,
          creator: { "@type": "Organization", name: "NextApp", url: `${SITE.url}${NEXTAPP.path}` },
        },
      },
    ],
  };
}
