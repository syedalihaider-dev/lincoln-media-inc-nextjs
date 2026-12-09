import Image from "next/image";
import PageShell from "@/components/Common/PageShell";
import ScrollSync from "@/components/Common/ScrollSync";
import Button from "@/components/Common/Button";
import { StartButton } from "@/components/Common/CtaButtons";
import { SITE } from "@/data/site";
import { ROBOTS } from "@/config/site";
import { NEXTAPP } from "@/data/nextapp";
import { YESTABLE, YT_SCREENS, YT_PHOTOS } from "@/data/yestable";
import YesTableMotion from "./YesTableMotion";
import s from "./YesTable.module.css";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

// A phone: a slim teal-black body, like the app's header
function Phone({ shot, className = "", sizes, priority = false, ...rest }) {
  return (
    <figure className={`${s.phone} ${className}`} {...rest}>
      <span className={s.glass}>
        <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes={sizes} priority={priority} />
      </span>
    </figure>
  );
}

// A photograph in an arched dining-room window
function Arch({ photo, className = "", sizes, priority = false, ...rest }) {
  return (
    <figure className={`${s.arch} ${className}`} {...rest}>
      <span className={s.archInner} data-arch-inner>
        <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} sizes={sizes} priority={priority} />
      </span>
    </figure>
  );
}

/**
 * /nextapp/yestable: NextApp's YESTABLE, event management and guest intelligence. Its own world, from the
 * app: the linen cream (#F4EBE9) of its screens, the deep teal (#1E5051) of its headers, its dinner-party
 * photography, the arch of a dining-room window, a place card, a printed menu. Quiet and unhurried:
 * things are revealed, dealt and served rather than thrown. Six movements:
 *   A Hero        — an arched window onto a dinner party, a place card, the app's home
 *   B Welcome     — the app's own questions, then its two doors: guest and host
 *   C Guest       — four profile screens dealt across the table like place cards (pinned, desktop)
 *   D Host        — the host's flow as a printed menu: six courses, each screen unveiled in an arch
 *   E At the table — invitations, the event, the chat, updates; the app's menu running beneath
 *   F Close       — the teal of the app, "You've set your seat at the YesTable."
 * Server-rendered; YesTableMotion is the only client code.
 */
export default function YesTablePage() {
  const { hero, welcome, guest, host, table, close } = YESTABLE;

  return (
    <>
      <PageShell current={NEXTAPP.path} solidHeader>
        <div className={s.page} data-yt>
          {/* ---------- A · Hero ---------- */}
          <section className={s.hero} aria-labelledby="yt-title" data-hero>
            <div className={s.heroCopy} data-hero-copy>
              <nav className={s.crumbs} aria-label="Breadcrumb">
                <ol>
                  <li><a href="/">Home</a></li>
                  <li><a href={NEXTAPP.path}>NextApp</a></li>
                  <li aria-current="page">YESTABLE</li>
                </ol>
              </nav>
              <Image className={s.heroLogo} src={YESTABLE.logo.src} width={YESTABLE.logo.width} height={YESTABLE.logo.height} alt="YesTable" sizes="140px" priority />
              <p className={s.eyebrow}><span>{hero.eyebrow}</span><em>{hero.tag}</em></p>
              <h1 id="yt-title" className={s.title}>
                <span className="lm-sr-only">YESTABLE: </span>
                {hero.title.map((l, n) => <span key={l} className={s.titleLine} style={{ "--i": n }}><span>{l}</span></span>)}
              </h1>
              <p className={s.intro}>{hero.intro}</p>
              <div className={`${s.actions} ${s.onLight}`}>
                <Button href="#yt-guest" icon="down">Take a seat</Button>
                <Button href={YESTABLE.portfolio} variant="text" icon="right">NextApp portfolio</Button>
              </div>
            </div>
            <div className={s.heroStage}>
              <Arch photo={YT_PHOTOS.party} className={s.heroArch} sizes="(max-width: 900px) 86vw, 44vw" priority data-hero-arch />
              <p className={s.placeCard} aria-hidden="true" data-place-card><span>{hero.placeCard.top}</span><b>{hero.placeCard.bottom}</b></p>
              <div className={s.heroPhone} data-hero-phone>
                <Phone shot={YT_SCREENS.home} sizes="(max-width: 900px) 44vw, 250px" priority />
              </div>
            </div>
            <dl className={s.meta}>
              {hero.meta.map((m) => <div key={m.k}><dt>{m.k}</dt><dd>{m.v}</dd></div>)}
            </dl>
          </section>

          {/* ---------- B · Welcome ---------- */}
          <section className={s.welcome} aria-labelledby="yt-welcome">
            <h2 id="yt-welcome" className={s.questions}>
              {welcome.lines.map((l) => <span key={l} className={s.qLine} data-q><span>{l}</span></span>)}
              <span className={`${s.qLine} ${s.qAnswer}`} data-q><span>{welcome.answer}</span></span>
            </h2>
            <div className={s.doors}>
              <article className={s.door} data-door>
                <h3>{welcome.roles[0].name}</h3>
                <p>{welcome.roles[0].text}</p>
              </article>
              <Phone shot={YT_SCREENS.welcome} className={s.doorPhone} sizes="(max-width: 900px) 56vw, 260px" data-door-phone />
              <article className={s.door} data-door>
                <h3>{welcome.roles[1].name}</h3>
                <p>{welcome.roles[1].text}</p>
              </article>
            </div>
          </section>

          {/* ---------- C · The guest profile ---------- */}
          <section id="yt-guest" className={s.guest} aria-labelledby="yt-guest-title" data-guest>
            <div className={s.guestInner}>
              <header className={s.guestHead}>
                <p className={s.kicker}>{guest.kicker}</p>
                <h2 id="yt-guest-title" className={s.h2}>{guest.title}</h2>
                <p className={s.lead}>{guest.lead}</p>
              </header>
              <ol className={s.deal} data-deal>
                {guest.cards.map((c, n) => (
                  <li key={c.key} className={s.dealCard} style={{ "--n": n }} data-deal-card={n}>
                    <Phone shot={YT_SCREENS[c.key]} sizes="(max-width: 900px) 44vw, 230px" />
                    <div className={s.dealNote} data-deal-note>
                      <h3>{c.name}</h3>
                      <p>{c.note}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <ul className={s.chips} aria-label="Common allergens a guest can set">
                {guest.chips.map((c) => <li key={c} data-chip>{c}</li>)}
              </ul>
            </div>
          </section>

          {/* ---------- D · The host's menu ---------- */}
          <section className={s.host} aria-labelledby="yt-host">
            <header className={s.menuHead}>
              <p className={s.kicker}>{host.kicker}</p>
              <h2 id="yt-host" className={s.h2}>{host.title}</h2>
              <span className={s.flourish} aria-hidden="true" />
            </header>
            <ol className={s.courses}>
              {host.courses.map((c, n) => (
                <li key={c.key} className={`${s.course} ${n % 2 ? s.courseFlip : ""}`} data-course>
                  <div className={s.courseText}>
                    <span className={s.roman}>{ROMAN[n]}</span>
                    <h3 className={s.courseName}>{c.name}<span className={s.leader} aria-hidden="true" data-leader /></h3>
                    <p className={s.courseNote}>{c.note}</p>
                  </div>
                  <div className={s.courseShot} data-course-shot>
                    <Phone shot={YT_SCREENS[c.key]} sizes="(max-width: 900px) 56vw, 250px" />
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------- E · At the table ---------- */}
          <section className={s.table} aria-labelledby="yt-table">
            <div className={s.tableTop}>
              <header className={s.head}>
                <p className={s.kicker}>{table.kicker}</p>
                <h2 id="yt-table" className={s.h2}>{table.title}</h2>
              </header>
              <Arch photo={YT_PHOTOS.host} className={s.tableArch} sizes="(max-width: 900px) 60vw, 26vw" data-table-arch />
            </div>
            <ul className={s.tiles}>
              {table.tiles.map((t) => (
                <li key={t.key} className={s.tile} data-tile>
                  <div className={s.tileShot}><Phone shot={YT_SCREENS[t.key]} sizes="(max-width: 900px) 40vw, 200px" /></div>
                  <h3>{t.name}</h3>
                  <p>{t.note}</p>
                </li>
              ))}
            </ul>
            <div className={s.menuRun} aria-hidden="true">
              <div className={s.menuTrack}>
                {[0, 1].map((k) => (
                  <Image key={k} src={YESTABLE.menuStrip.src} width={YESTABLE.menuStrip.width} height={YESTABLE.menuStrip.height} alt="" sizes="1400px" />
                ))}
              </div>
            </div>
            <p className="lm-sr-only">{YESTABLE.menuStrip.alt}</p>
          </section>

          {/* ---------- Close ---------- */}
          <section className={s.close} aria-labelledby="yt-close" data-close>
            <Arch photo={YT_PHOTOS.tabletop} className={s.closeArch} sizes="(max-width: 900px) 60vw, 300px" data-close-arch />
            <Image className={s.closeLogo} src={YESTABLE.logoCream.src} width={YESTABLE.logoCream.width} height={YESTABLE.logoCream.height} alt="YesTable" sizes="130px" />
            <h2 id="yt-close" className={s.closeTitle} data-close-title>{close.title}</h2>
            <p className={s.closeLine}>{close.line}</p>
            <div className={`${s.actions} ${s.onDark}`} data-close-rise>
              <Button href={YESTABLE.portfolio} icon="right">Back to NextApp portfolio</Button>
              <StartButton variant="outline" icon="right">Start your project</StartButton>
            </div>
            <p className={s.closeFoot}>Project {YESTABLE.number} of 05 · <a href={NEXTAPP.path}>NextApp</a></p>
          </section>
        </div>
        <YesTableMotion />
        <ScrollSync />
      </PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
    </>
  );
}

export function yesTableMetadata() {
  const { title, description } = YESTABLE.seo;
  const images = [YESTABLE.share];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: YESTABLE.path },
    robots: ROBOTS,
    openGraph: { type: "article", url: YESTABLE.path, title, description, siteName: SITE.name, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((x) => x.url) },
  };
}

function jsonLd() {
  const url = `${SITE.url}${YESTABLE.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: YESTABLE.seo.title,
        description: YESTABLE.seo.description,
        url,
        isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
            { "@type": "ListItem", position: 2, name: "NextApp", item: `${SITE.url}${NEXTAPP.path}` },
            { "@type": "ListItem", position: 3, name: "YESTABLE", item: url },
          ],
        },
        about: {
          "@type": "SoftwareApplication",
          name: "YesTable",
          applicationCategory: "LifestyleApplication",
          description: YESTABLE.hero.intro,
          creator: { "@type": "Organization", name: "NextApp", url: `${SITE.url}${NEXTAPP.path}` },
        },
      },
    ],
  };
}
