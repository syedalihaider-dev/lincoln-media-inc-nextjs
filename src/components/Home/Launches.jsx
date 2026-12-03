"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { SYBRID, SYBRID_LAUNCHES } from "@/data/sybrid";
import SectionLabel from "@/components/Common/SectionLabel";
import RevealText from "@/components/Common/RevealText";
import Button from "@/components/Common/Button";
import { sfx, useSiteMotion } from "@/lib/motion";
import { gsap, useGSAP, ANY_MOTION } from "@/lib/gsap";
import styles from "./Launches.module.css";

const pad = (n) => String(n).padStart(2, "0");

/**
 * Chapter 05 — Sybrid launches: an exhibition, not a gallery. Where the work chapter before it is a
 * film strip that travels sideways, this one stands still: a typographic index of the five launches
 * beside a single stage that shows the chosen product's full visual (native 16:10, never cropped),
 * with its description and a way into its own page (/launches/<slug>) beneath. Pointing at, clicking
 * or tabbing to a name changes the exhibit. Tablets and phones swipe through the exhibits instead.
 * Every link stays on this site — never Sybrid's external site.
 */
export default function Launches() {
  const section = useRef(null);
  const [active, setActive] = useState(0);
  const { ready } = useSiteMotion();
  const total = SYBRID_LAUNCHES.length;

  const pick = (i) => {
    if (i === active) return;
    setActive(i);
    sfx("tick");
  };

  useGSAP(() => {
    if (!ready) return;
    const q = gsap.utils.selector(section);
    const mm = gsap.matchMedia();
    mm.add(ANY_MOTION, () => {
      // one entrance: the brand line, the index rules drawing in, the stage opening like a shutter
      gsap.timeline({ scrollTrigger: { trigger: q("[data-viewer]")[0], start: "top 78%", once: true } })
        .from(q("[data-head-copy]"), { y: 24, opacity: 0, duration: 1.1, stagger: 0.1 })
        .from(q("[data-entry]"), { y: 30, opacity: 0, duration: 1, stagger: 0.07 }, 0.1)
        .fromTo(q("[data-stage]"), { clipPath: "inset(10% 6% 10% 6%)", opacity: 0 }, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 1.5, ease: "expo.inOut" }, 0.2);
    });
    return () => mm.revert();
  }, { dependencies: [ready], scope: section });

  return (
    <section ref={section} id="launches" className={styles.section} data-chapter="Launches" data-nav="work" aria-labelledby="launches-title">
      <header className={styles.head}>
        <div className={styles.headMain}>
          <SectionLabel index="05">Sybrid launches</SectionLabel>
          <RevealText id="launches-title" className={styles.title}>
            Launched by Sybrid. <em>Five products for the way enterprises talk, serve, hire and comply.</em>
          </RevealText>
        </div>
        <div className={styles.headAside} data-head-copy>
          {/* Sybrid's mark, shown in white on navy (as Sybrid's own dark footer does) */}
          <Image src={SYBRID.logo} alt="Sybrid" className={styles.logo} sizes="110px" />
          <p className={styles.lead}>{SYBRID.about}</p>
        </div>
      </header>

      <div className={styles.viewer} data-viewer>
        {/* The index (desktop): choosing a name changes the exhibit */}
        <ol className={styles.index} aria-label="Sybrid launches">
          {SYBRID_LAUNCHES.map((l, i) => (
            <li key={l.slug} data-entry>
              <button
                type="button"
                className={`${styles.entry} ${i === active ? styles.on : ""}`}
                aria-pressed={i === active}
                aria-controls={`exhibit-${l.slug}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
                onFocus={() => pick(i)}
                onClick={() => pick(i)}
              >
                <span className={styles.entryNo}>{pad(i + 1)}</span>
                <span className={styles.entryName}>{l.name}</span>
                <span className={styles.entryKind}>{l.kind}</span>
              </button>
            </li>
          ))}
        </ol>

        {/* The exhibits: stacked on one stage on desktop, a swipeable row on tablets and phones */}
        <div className={styles.stage} data-stage>
          {SYBRID_LAUNCHES.map((l, i) => (
            <article key={l.slug} id={`exhibit-${l.slug}`} className={`${styles.exhibit} ${i === active ? styles.shown : ""}`} aria-labelledby={`exhibit-${l.slug}-name`}>
              <a href={l.path} className={styles.visual} tabIndex={-1} aria-hidden="true">
                {/* the complete launch visual at its own 16:10 ratio, on its own white */}
                <Image src={l.image} alt="" fill sizes="(max-width: 1024px) 86vw, 60vw" quality={85} />
              </a>
              <div className={styles.caption}>
                <p className={styles.meta}><span>{pad(i + 1)} / {pad(total)}</span><span>{l.kind}</span></p>
                <div className={styles.captionMain}>
                  <h3 id={`exhibit-${l.slug}-name`} className={styles.name}>{l.name}</h3>
                  <p className={styles.headline}>{l.headline}</p>
                </div>
                <p className={styles.summary}>{l.summary}</p>
                <Button href={l.path} icon="right" size="sm" className={styles.cta} aria-label={`Explore ${l.name}, the Sybrid launch`}>{`Explore ${l.name}`}</Button>
              </div>
            </article>
          ))}
        </div>
      </div>
      <p className={styles.swipe} aria-hidden="true">Swipe to see all {total} launches →</p>
    </section>
  );
}
