"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { SYBRID, SYBRID_LAUNCHES } from "@/data/sybrid";
import { SYBRID_PATH } from "@/data/sybrid-profile";
import SectionLabel from "@/components/Common/SectionLabel";
import Button from "@/components/Common/Button";
import { sfx, useSiteMotion } from "@/lib/motion";
import { gsap, useGSAP, ANY_MOTION } from "@/lib/gsap";
import styles from "./Launches.module.css";

const pad = (n) => String(n).padStart(2, "0");
// The pinned exhibition runs on wide, tall-enough screens with motion allowed; everywhere else the same
// row works by choice (index on desktop) or by swiping (tablets and phones)
const PINNED = "(min-width: 1025px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";
const STEP = 0.75; // viewport heights of scrolling per launch
const HOLD = 0.6; // steps the last launch stays on stage before the pin lets go

/**
 * Chapter 05 — Sybrid launches: ONE composition in one row. Left, the brand (Sybrid's logo, a short
 * introduction, the index of its launches); right, the viewer. A seam runs between them, and Sybrid's
 * standalone icon belongs to both.
 *
 * Desktop (pinned): the row opens as a single brand frame — the server-floor photograph across the
 * whole width, the icon large in the viewer. Scrolling, the first launch wipes in over the photograph
 * while the icon settles onto the seam; each next launch wipes in over the last (the one beneath recedes),
 * and the icon travels down the seam, a quarter-turn and a bit per launch, filling it as it goes — the
 * section's progress drawn in the brand's own mark. The index follows and can jump to any launch.
 * Without motion the index switches launches; on tablets and phones the brand sits above a swipe row.
 *
 * Every visual is shown whole at its native 16:10 on its own white; every link opens the launch's page
 * on this site (/launches/<slug>) — never Sybrid's external site.
 */
export default function Launches() {
  const section = useRef(null);
  const tlRef = useRef(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const { ready, scrollTo } = useSiteMotion();
  const total = SYBRID_LAUNCHES.length;

  const show = (i) => { if (activeRef.current !== i) { activeRef.current = i; setActive(i); } };

  // Choosing a launch: on the pinned exhibition, glide to the scroll position where it has fully arrived;
  // otherwise just change the exhibit
  const go = (i) => {
    const tl = tlRef.current;
    if (tl?.scrollTrigger) {
      const st = tl.scrollTrigger;
      scrollTo(st.start + ((i + 1) / tl.duration()) * (st.end - st.start));
    } else show(i);
    if (i !== activeRef.current || tl) sfx("tick");
  };

  useGSAP(() => {
    if (!ready) return;
    const root = section.current;
    const q = gsap.utils.selector(root);
    const one = (sel) => root.querySelector(sel);
    const mm = gsap.matchMedia();

    // Arrival (everywhere with motion): the logo draws in, the copy follows
    mm.add(ANY_MOTION, () => {
      gsap.timeline({ scrollTrigger: { trigger: root, start: "top 70%", once: true } })
        .fromTo(q("[data-logo]"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" })
        .from(q("[data-brand-copy]"), { y: 26, opacity: 0, duration: 1.1, stagger: 0.08 }, 0.45)
        .from(q("[data-entry]"), { x: -24, opacity: 0, duration: 0.9, stagger: 0.06 }, 0.7);
    });

    // Tablets and phones: the icon turns into place, each launch rises as it reaches the screen
    mm.add("(max-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(q("[data-icon]"), { rotate: -80, scale: 0.6, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, duration: 1.8, scrollTrigger: { trigger: root, start: "top 70%", once: true } });
      gsap.from(q("[data-exhibit]"), { x: 60, opacity: 0, duration: 1.2, stagger: 0.1, scrollTrigger: { trigger: one("[data-viewer]"), start: "top 85%", once: true } });
    });

    // Desktop: the pinned exhibition
    mm.add(PINNED, () => {
      const stage = one("[data-stage]");
      const icon = one("[data-icon]");
      const exhibits = q("[data-exhibit]");
      const plates = exhibits.map((e) => e.querySelector("[data-plate]"));
      const captions = exhibits.map((e) => e.querySelector("[data-caption]"));
      const n = exhibits.length;
      root.setAttribute("data-pinned", "");

      // the icon's resting place is the top of the seam (CSS); it starts centred on the viewer, large
      const split = () => stage.querySelector("[data-viewer]").offsetLeft;
      const startX = () => split() + (stage.offsetWidth - split()) / 2 - (icon.offsetLeft + icon.offsetWidth / 2);
      const startY = () => stage.offsetHeight * 0.44 - (icon.offsetTop + icon.offsetHeight / 2);
      const travel = () => one("[data-seam]").offsetHeight - icon.offsetHeight;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        // the launch that has (mostly) arrived is the current one — read from the timeline itself, which the
        // scrub keeps moving after the last scroll event; React hears about it only when it changes
        onUpdate: () => show(Math.max(0, Math.min(n - 1, Math.floor(tl.time() - 0.5)))),
        scrollTrigger: {
          trigger: stage, start: "top top", end: () => "+=" + (n + HOLD) * STEP * innerHeight,
          pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true,
        },
      });
      tlRef.current = tl;

      // the brand frame: the photograph settles slowly for the whole exhibition
      tl.fromTo(one("[data-photo]"), { scale: 1.14 }, { scale: 1, duration: n + HOLD }, 0);

      // step 0 — the brand opens onto the first launch: the cover words leave, the icon settles onto the seam
      tl.to(q("[data-cover] > *"), { x: -70, opacity: 0, duration: 0.55, stagger: 0.06 }, 0)
        .fromTo(icon, { x: startX, y: startY, scale: 3.2, rotate: -40 }, { x: 0, y: 0, scale: 1, rotate: 0, duration: 1, ease: "power2.inOut" }, 0);

      exhibits.forEach((ex, k) => {
        // each launch wipes in from the right over what is on stage; its plate and words arrive a beat later
        tl.fromTo(ex, { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" }, k)
          .fromTo(plates[k], { xPercent: 16 }, { xPercent: 0, duration: 1, ease: "power2.out" }, k)
          .fromTo(captions[k], { xPercent: 22, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, k + 0.2);
        if (k === 0) return;
        // the launch beneath recedes into the room
        tl.to(plates[k - 1], { xPercent: -10, scale: 0.92, opacity: 0.3, duration: 1, ease: "power2.inOut" }, k)
          .to(captions[k - 1], { xPercent: -12, opacity: 0, duration: 0.6 }, k)
          // the icon travels down the seam, turning, filling the seam behind it
          .to(icon, { y: () => (travel() * k) / (n - 1), rotate: 80 * k, duration: 1, ease: "power2.inOut" }, k);
      });
      tl.fromTo(one("[data-seam-fill]"), { scaleY: 0 }, { scaleY: 1, duration: n - 1, ease: "none" }, 1)
        .to({}, { duration: HOLD });

      return () => { tlRef.current = null; root.removeAttribute("data-pinned"); };
    });
    return () => mm.revert();
  }, { dependencies: [ready], scope: section });

  return (
    <section ref={section} id="launches" className={styles.section} data-chapter="Launches" data-nav="work" aria-labelledby="launches-title">
      <div className={styles.stage} data-stage>
        {/* the brand frame: the server floor that opens the /sybrid profile, across the whole row */}
        <div className={styles.backdrop} aria-hidden="true">
          <picture className={styles.photo} data-photo>
            <source media="(max-width: 760px)" srcSet="/images/sybrid/hero-sm.webp" />
            {/* eslint-disable-next-line @next/next/no-img-element -- art-directed <picture>; decorative here */}
            <img src="/images/sybrid/hero.webp" alt="" loading="lazy" decoding="async" />
          </picture>
        </div>

        {/* ---------- The brand ---------- */}
        <div className={styles.brand}>
          <SectionLabel index="05">Sybrid launches</SectionLabel>
          <p className={styles.logo} data-logo>
            <Image src={SYBRID.logoWhite} alt="Sybrid — a Lakson Group company" sizes="(max-width: 600px) 60vw, 300px" />
          </p>
          <h2 id="launches-title" className={styles.title} data-brand-copy>Launched by Sybrid.</h2>
          <p className={styles.lead} data-brand-copy>{SYBRID.about}</p>
          <div data-brand-copy>
            <Button href={SYBRID_PATH} variant="outline" icon="right" size="sm">Discover Sybrid</Button>
          </div>
          {/* the index: the whole collection at a glance, and a way to any launch */}
          <ol className={styles.index} aria-label="Sybrid launches">
            {SYBRID_LAUNCHES.map((l, i) => (
              <li key={l.slug} data-entry>
                <button type="button" className={`${styles.entry} ${i === active ? styles.on : ""}`} aria-current={i === active ? "true" : undefined} aria-controls={`exhibit-${l.slug}`} onClick={() => go(i)}>
                  <span className={styles.entryNo}>{pad(i + 1)}</span>
                  <span className={styles.entryName}>{l.name}</span>
                  <span className={styles.entryKind}>{l.kind}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        {/* the seam between brand and launches; the icon rests on it and fills it as the launches pass */}
        <span className={styles.seam} data-seam aria-hidden="true"><i data-seam-fill /></span>
        <div className={styles.icon} data-icon aria-hidden="true">
          <Image src={SYBRID.icon} alt="" sizes="(max-width: 1024px) 26vw, 260px" />
        </div>

        {/* ---------- The launches ---------- */}
        <div className={styles.viewer} data-viewer>
          {/* what the viewer says before the first launch wipes in (pinned desktop only) */}
          <div className={styles.cover} data-cover aria-hidden="true">
            <p className={styles.coverKick}>The launch collection · {pad(total)}</p>
            <p className={styles.coverLine}>Five products for the way enterprises talk, serve, hire and comply.</p>
            <p className={styles.coverCue}><span />Scroll to open</p>
          </div>

          {SYBRID_LAUNCHES.map((l, i) => (
            <article
              key={l.slug}
              id={`exhibit-${l.slug}`}
              className={`${styles.exhibit} ${i === active ? styles.shown : ""}`}
              data-exhibit
              aria-labelledby={`exhibit-${l.slug}-name`}
              // keyboard: reaching a launch's link on the pinned exhibition brings that launch on stage
              onFocus={() => tlRef.current && i !== activeRef.current && go(i)}
            >
              <a href={l.path} className={styles.visual} data-plate tabIndex={-1} aria-hidden="true">
                {/* the complete launch visual at its own 16:10 ratio, on its own white */}
                <Image src={l.image} alt="" fill sizes="(max-width: 1024px) 86vw, 56vw" quality={85} />
                <span className={styles.visualCue}>View launch</span>
              </a>
              <div className={styles.caption} data-caption>
                <p className={styles.meta}><span>{pad(i + 1)} / {pad(total)}</span><span>{l.kind}</span></p>
                <div className={styles.captionMain}>
                  <h3 id={`exhibit-${l.slug}-name`} className={styles.name}>{l.name}</h3>
                  <p className={styles.headline}>{l.headline}</p>
                </div>
                <div className={styles.captionSide}>
                  <p className={styles.summary}>{l.summary}</p>
                  <Button href={l.path} icon="right" size="sm" aria-label={`Explore ${l.name}, the Sybrid launch`}>{`Explore ${l.name}`}</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <p className={styles.swipe} aria-hidden="true">Swipe to see all {total} launches →</p>
    </section>
  );
}
