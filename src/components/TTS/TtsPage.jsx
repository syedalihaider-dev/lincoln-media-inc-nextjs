import Image from "next/image";
import PageShell from "@/components/Common/PageShell";
import ScrollSync from "@/components/Common/ScrollSync";
import Button from "@/components/Common/Button";
import { StartButton } from "@/components/Common/CtaButtons";
import { SITE } from "@/data/site";
import { ROBOTS } from "@/config/site";
import { NEXTAPP } from "@/data/nextapp";
import { TTS, TTS_SCREENS, TTS_PANELS } from "@/data/tts";
import TtsMotion from "./TtsMotion";
import s from "./Tts.module.css";

const pad = (n) => String(n).padStart(2, "0");

/*
 * An LED sign, in CSS: a fixed grid of dots (the unlit LEDs) and a line of text scrolling behind a mask
 * of the same grid, so only the dots light up, the way a real dot-matrix sign works. Decorative: the
 * text is also on the page as real text.
 */
function LedSign({ text, className = "", size = "md", still = false, ...rest }) {
  return (
    <div className={`${s.led} ${s[`led_${size}`]} ${still ? s.ledStill : ""} ${className}`} aria-hidden="true" {...rest}>
      <div className={s.ledLit}>
        <div className={s.ledTrack}>
          {still ? <span>{text}</span> : <><span>{text}</span><span>{text}</span></>}
        </div>
      </div>
    </div>
  );
}

// A phone: a thin black body around a real screen, shown from its top
function Phone({ shot, className = "", sizes, priority = false, ...rest }) {
  return (
    <figure className={`${s.phone} ${className}`} {...rest}>
      <span className={s.phoneGlass}>
        <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes={sizes} priority={priority} />
      </span>
    </figure>
  );
}

// The Bluetooth link: three arcs that light in turn
const Signal = ({ className }) => (
  <svg className={className} viewBox="0 0 60 60" aria-hidden="true" focusable="false">
    <path d="M14 30a16 16 0 0 1 16-16" /><path d="M6 30a24 24 0 0 1 24-24" /><path d="M-2 30a32 32 0 0 1 32-32" />
  </svg>
);

/**
 * /nextapp/tts: NextApp's TTS, an IoT LED controller app. Its own world: the black of an LED sign's
 * face, TTS's signal red (#AC0F11, from its app and logo) and the glow of lit LEDs, and the app's
 * blush-white for the product itself. Four movements:
 *   A Hero         — an LED sign scrolls TTS's own line; the phone that drives it, linked by Bluetooth
 *   B Three steps  — Connect, Create, Display (TTS's own steps), pinned on desktop: the phone's screen
 *                    changes with the step while a row of LEDs lights up across the sign
 *   C The surface  — the app's control screen taken apart, its real panels annotated
 *   D Hardware + close — the product shot, the protocol features, and an LED sign signing off
 * Server-rendered; TtsMotion is the only client code.
 */
export default function TtsPage() {
  const { hero, link, surface, hardware, close } = TTS;
  const linkScreens = link.steps.flatMap((st, n) => st.screens.map((k) => ({ k, step: n })));

  return (
    <>
      <PageShell current={NEXTAPP.path}>
        <div className={s.page} data-tts>
          {/* ---------- A · Hero ---------- */}
          <section className={s.hero} aria-labelledby="tts-title" data-hero>
            <div className={s.heroGlow} aria-hidden="true" />
            <div className={s.heroCopy} data-hero-copy>
              <nav className={s.crumbs} aria-label="Breadcrumb">
                <ol>
                  <li><a href="/">Home</a></li>
                  <li><a href={NEXTAPP.path}>NextApp</a></li>
                  <li aria-current="page">TTS</li>
                </ol>
              </nav>
              <Image className={s.heroLogo} src={TTS.logo.white} width={TTS.logo.width} height={TTS.logo.height} alt="TTS" sizes="220px" priority />
              <p className={s.eyebrow}><span>{hero.eyebrow}</span><span className={s.eyebrowRed}>{hero.tagline}</span></p>
              <h1 id="tts-title" className={s.title}>
                <span className="lm-sr-only">TTS: </span>
                {hero.title.map((l, n) => <span key={l} className={s.titleLine} style={{ "--i": n }}><span>{l}</span></span>)}
              </h1>
              <p className={s.intro}>{hero.intro}</p>
              <div className={s.actions}>
                <Button href="#tts-steps" icon="down">See how it works</Button>
                <Button href={TTS.portfolio} variant="text" icon="right" className={s.textBtn}>NextApp portfolio</Button>
              </div>
            </div>
            <div className={s.heroDevice} data-hero-device>
              <Signal className={s.heroSignal} />
              <Phone shot={TTS_SCREENS.compose} className={s.heroPhone} sizes="(max-width: 900px) 56vw, 320px" priority />
            </div>
            <LedSign text={hero.marquee} size="xl" className={s.heroLed} />
            <dl className={s.meta}>
              {hero.meta.map((m) => <div key={m.k}><dt>{m.k}</dt><dd>{m.v}</dd></div>)}
            </dl>
          </section>

          {/* ---------- B · Three steps: Connect, Create, Display ---------- */}
          <section id="tts-steps" className={s.steps} aria-labelledby="tts-steps-title" data-steps>
            <div className={s.stepsInner}>
              <header className={s.stepsHead}>
                <p className={s.kicker}><span className={s.kickerDot} />{link.kicker}</p>
                <h2 id="tts-steps-title" className={s.h2}>{link.title}</h2>
              </header>
              <ol className={s.stepList}>
                {link.steps.map((st, n) => (
                  <li key={st.name} className={`${s.step} ${n === 0 ? s.stepOn : ""}`} data-step={n}>
                    <span className={s.stepNo}>{pad(n + 1)}</span>
                    <h3 className={s.stepName}>{st.name}</h3>
                    <p className={s.stepText}>{st.text}</p>
                    {/* phones and tablets: each step shows its own screens */}
                    <div className={s.stepShots}>
                      {st.screens.map((k) => <Phone key={k} shot={TTS_SCREENS[k]} className={s.stepPhone} sizes="(max-width: 900px) 44vw, 1px" />)}
                    </div>
                  </li>
                ))}
              </ol>
              {/* desktop: one phone, its screen following the step; a row of LEDs lights from step to step */}
              <div className={s.stepStage} aria-hidden="true">
                <div className={s.stepBoard}>
                  {link.steps.map((st, n) => <LedSign key={st.name} text={st.name.toUpperCase()} size="board" still className={`${s.boardWord} ${n === 0 ? s.boardOn : ""}`} data-board={n} />)}
                </div>
                <div className={s.stepDevice}>
                  {linkScreens.map(({ k }, n) => (
                    <Phone key={k} shot={TTS_SCREENS[k]} className={`${s.stagePhone} ${n === 0 ? s.stagePhoneOn : ""}`} sizes="(max-width: 900px) 1px, 320px" data-stage-shot={n} />
                  ))}
                </div>
              </div>
              <div className={s.meter} aria-hidden="true">
                <span className={s.meterFill} data-meter />
                <ol className={s.meterLabels}>{link.steps.map((st, n) => <li key={st.name}>{pad(n + 1)} {st.name}</li>)}</ol>
              </div>
            </div>
          </section>

          {/* ---------- C · The control surface ---------- */}
          <section className={s.surface} aria-labelledby="tts-surface" data-surface>
            <header className={s.surfaceHead}>
              <p className={`${s.kicker} ${s.kickerDark}`}><span className={s.kickerDot} />{surface.kicker}</p>
              <h2 id="tts-surface" className={s.h2}>{surface.title}</h2>
              <p className={s.surfaceLead}>{surface.lead}</p>
            </header>
            <ol className={s.exploded}>
              {surface.panels.map((p, n) => {
                const img = TTS_PANELS[p.key];
                return (
                  <li key={p.key} className={`${s.part} ${n % 2 ? s.partRight : ""}`} data-part={n}>
                    <figure className={s.partShot} data-part-shot style={{ aspectRatio: `${img.width} / ${img.height}` }}>
                      <Image src={img.src} width={img.width} height={img.height} alt={img.alt} sizes="(max-width: 900px) 88vw, 460px" />
                    </figure>
                    <div className={s.partNote} data-part-note>
                      <span className={s.partRule} aria-hidden="true" />
                      <span className={s.partNo}>{pad(n + 1)}</span>
                      <h3 className={s.partName}>{p.name}</h3>
                      <p className={s.partText}>{p.note}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* ---------- D · App to hardware ---------- */}
          <section className={s.hardware} aria-labelledby="tts-hardware" data-hardware>
            <figure className={s.product} data-product>
              <Image src={TTS.product.src} width={TTS.product.width} height={TTS.product.height} alt={TTS.product.alt} sizes="(max-width: 900px) 100vw, 92vw" />
            </figure>
            <div className={s.hardwareCopy}>
              <p className={`${s.kicker} ${s.kickerDark}`}><span className={s.kickerDot} />{hardware.kicker}</p>
              <h2 id="tts-hardware" className={s.h2}>{hardware.title}</h2>
              <ul className={s.chips} aria-label="Connectivity and sign control in TTS">
                {hardware.chips.map((c) => <li key={c} data-chip>{c}</li>)}
              </ul>
            </div>
          </section>

          {/* ---------- Close ---------- */}
          <section className={s.close} aria-labelledby="tts-close" data-close>
            <LedSign text={close.marquee} size="lg" className={s.closeLed} />
            <div className={s.closeBody}>
              <Image className={s.closeIcon} src={TTS.icon.src} width={TTS.icon.width} height={TTS.icon.height} alt="The TTS app icon" sizes="96px" />
              <h2 id="tts-close" className={s.closeTitle} data-close-title>{close.title.map((l) => <span key={l}>{l} </span>)}</h2>
              <p className={s.closeLine}>{close.line}</p>
              <div className={s.closeActions} data-close-rise>
                <Button href={TTS.portfolio} icon="right">Back to NextApp portfolio</Button>
                <StartButton variant="outline" icon="right">Start your project</StartButton>
              </div>
              <p className={s.closeFoot}>Project {TTS.number} of 05 · <a href={NEXTAPP.path}>NextApp</a></p>
            </div>
          </section>
        </div>
        <TtsMotion />
        <ScrollSync />
      </PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
    </>
  );
}

export function ttsMetadata() {
  const { title, description } = TTS.seo;
  const images = [TTS.share];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: TTS.path },
    robots: ROBOTS,
    openGraph: { type: "article", url: TTS.path, title, description, siteName: SITE.name, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((x) => x.url) },
  };
}

function jsonLd() {
  const url = `${SITE.url}${TTS.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: TTS.seo.title,
        description: TTS.seo.description,
        url,
        isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
            { "@type": "ListItem", position: 2, name: "NextApp", item: `${SITE.url}${NEXTAPP.path}` },
            { "@type": "ListItem", position: 3, name: "TTS", item: url },
          ],
        },
        about: {
          "@type": "SoftwareApplication",
          name: "TTS",
          applicationCategory: "UtilitiesApplication",
          description: TTS.hero.intro,
          creator: { "@type": "Organization", name: "NextApp", url: `${SITE.url}${NEXTAPP.path}` },
        },
      },
    ],
  };
}
