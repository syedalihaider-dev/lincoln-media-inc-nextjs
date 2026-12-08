"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { useScene, PIN, SMALL } from "@/components/ServicePage/scene";
import { CS_PAGE, ROOM, room as roomOf } from "@/data/case-studies";
import { Kicker, Facts, Chars, wordFit } from "../parts";
import c from "../common.module.css";
import s from "./Ledger.module.css";

/**
 * Room VII — Marhofer Timesheet. A ruled, paper-blue room like a timesheet. The dashboard files itself
 * together out of its own panels — header, check-in, salary, leave, certifications — each sliding in
 * from alternating sides and locking into place; a blue line runs down it like a check-in being
 * stamped; then each panel gets its tab, named as its own screen names it. Pinned on desktop; phones
 * get the panels sliding in as the screen scrolls through, the tabs as a row beneath.
 */
export default function Ledger() {
  const ref = useRef(null);
  const r = roomOf(ROOM.ledger);
  const { bands } = CS_PAGE.ledger;
  const tabs = bands.filter((b) => b.tab);

  useScene(ref, (mm, root) => {
    const q = gsap.utils.selector(root);
    const fromSide = (i) => (i % 2 ? 1 : -1);

    mm.add(PIN, () => {
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: q("[data-stage]")[0], start: "top top", end: "+=240%", pin: true, scrub: 0.8, anticipatePin: 1 } });
      tl.fromTo(q("[data-char]"), { yPercent: 110 }, { yPercent: 0, stagger: 0.012, duration: 0.14, ease: "power3.out" }, 0)
        .fromTo(q("[data-reveal]"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.03, duration: 0.14 }, 0.08)
        .fromTo(q("[data-band]"), { xPercent: (i) => fromSide(i) * 70, opacity: 0 }, { xPercent: 0, opacity: 1, stagger: 0.07, duration: 0.24, ease: "power3.out" }, 0.04)
        .fromTo(q("[data-scan]"), { yPercent: 0, opacity: 0 }, { yPercent: 100, opacity: 1, duration: 0.2 }, 0.46)
        .to(q("[data-scan]"), { opacity: 0, duration: 0.04 }, 0.64)
        .fromTo(q("[data-tab]"), { x: -40, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.04, duration: 0.12, ease: "power3.out" }, 0.6)
        .fromTo(q("[data-sheet]"), { scale: 1 }, { scale: 1.035, duration: 0.3 }, 0.7);
    });

    mm.add(SMALL, () => {
      gsap.fromTo(q("[data-band]"), { xPercent: (i) => fromSide(i) * 40, opacity: 0 }, { xPercent: 0, opacity: 1, stagger: 0.08, ease: "none", scrollTrigger: { trigger: q("[data-sheet]")[0], start: "top 88%", end: "center 55%", scrub: 0.5 } });
    });
  });

  return (
    <section ref={ref} id={`room-${r.slug}`} className={s.ledger} aria-labelledby={`room-${r.slug}-title`} data-room-anchor={r.slug} data-room-offset="1.3">
      <div className={s.stage} data-stage>
        <div className={s.copy}>
          <div data-reveal><Kicker room={r} /></div>
          <h2 id={`room-${r.slug}-title`} className={`${c.name} ${s.title}`} style={wordFit(r.name)}><Chars text={r.name} /></h2>
          <p className={s.brief} data-reveal>{r.brief}</p>
          <div data-reveal><Facts room={r} className={s.facts} /></div>
        </div>

        <div className={s.media}>
          <figure className={s.sheet} data-sheet style={{ aspectRatio: `${r.image.width} / ${r.image.height}` }}>
            {/* the whole screen for assistive tech and as the base; the bands are its own panels, cut out of it */}
            <span className={s.base}><Image src={r.image} alt={r.alt} fill sizes="(max-width: 900px) 100vw, 58vw" /></span>
            {bands.map((b, i) => (
              <span key={i} className={s.band} data-band style={{ clipPath: `inset(${b.from}% 0% ${100 - b.to}% 0%)` }} aria-hidden="true">
                <Image src={r.image} alt="" fill sizes="(max-width: 900px) 100vw, 58vw" />
              </span>
            ))}
            <span className={s.scanWrap} aria-hidden="true"><span className={s.scan} data-scan><i /></span></span>
          </figure>
          <ul className={s.tabs} aria-label={`${r.name}: its panels`}>
            {tabs.map((b) => (
              <li key={b.tab} className={s.tab} data-tab style={{ "--y": `${(b.from + b.to) / 2}%` }}>{b.tab}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
