"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { useScene, PIN, SMALL } from "@/components/ServicePage/scene";
import { CS_PAGE, ROOM, room as roomOf } from "@/data/case-studies";
import { Kicker, Facts, Chars, Lens, wordFit } from "../parts";
import c from "../common.module.css";
import s from "./Signal.module.css";

/**
 * Room VI — TTS, an app that drives LED signs. A dark room with the name burning behind it in LED dots.
 * The screenshot first shows only through a black dot sheet, the way a sign shows a message; scrolling
 * the sheet opens and falls away until the whole screen is lit, then two lenses come forward out of
 * the dark: the phone's LED Sign screen and the sign itself. Pinned on desktop; phones get the same
 * resolve as the screen scrolls through, and the lenses below it.
 */
export default function Signal() {
  const ref = useRef(null);
  const r = roomOf(ROOM.signal);
  const { lenses } = CS_PAGE.signal;

  useScene(ref, (mm, root) => {
    const q = gsap.utils.selector(root);

    mm.add(PIN, () => {
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: q("[data-stage]")[0], start: "top top", end: "+=220%", pin: true, scrub: 0.8, anticipatePin: 1 } });
      tl.fromTo(q("[data-char]"), { yPercent: 110 }, { yPercent: 0, stagger: 0.02, duration: 0.14, ease: "power3.out" }, 0)
        .fromTo(q("[data-reveal]"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.03, duration: 0.14 }, 0.08)
        .fromTo(q("[data-img]"), { scale: 1.18 }, { scale: 1, duration: 0.5 }, 0)
        // the dot sheet opens and falls away: the message resolves into the full screen
        .fromTo(q("[data-sheet]"), { scale: 1, opacity: 1 }, { scale: 2.8, opacity: 0, duration: 0.32 }, 0.26)
        .fromTo(q("[data-ghost]"), { xPercent: 4 }, { xPercent: -8, duration: 1 }, 0)
        .fromTo(q("[data-lens]"), { y: (i) => innerHeight * (0.45 + i * 0.15), opacity: 0, rotate: (i) => (i ? -4 : 5) }, { y: 0, opacity: 1, rotate: (i) => (i ? -1.5 : 2), stagger: 0.08, duration: 0.3, ease: "power2.out" }, 0.52)
        .to(q("[data-shot]"), { yPercent: -3, duration: 0.4 }, 0.6);
    });

    mm.add(SMALL, () => {
      gsap.fromTo(q("[data-sheet]"), { scale: 1, opacity: 1 }, { scale: 2.6, opacity: 0, ease: "none", scrollTrigger: { trigger: q("[data-shot]")[0], start: "top 80%", end: "center 45%", scrub: 0.5 } });
      q("[data-lens]").forEach((l) => gsap.from(l, { y: 60, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: l, start: "top 90%", once: true } }));
    });
  });

  return (
    <section ref={ref} id={`room-${r.slug}`} className={s.signal} aria-labelledby={`room-${r.slug}-title`} data-room-anchor={r.slug} data-room-offset="0.5">
      <div className={s.stage} data-stage>
        <p className={s.ghost} aria-hidden="true"><span data-ghost>{r.name}</span></p>

        <div className={s.copy}>
          <div data-reveal><Kicker room={r} /></div>
          <h2 id={`room-${r.slug}-title`} className={`${c.name} ${s.title}`} style={wordFit(r.name)}><Chars text={r.name} /></h2>
          <p className={s.brief} data-reveal>{r.brief}</p>
          <div data-reveal><Facts room={r} className={s.facts} /></div>
        </div>

        <div className={s.media}>
          <figure className={s.shot} data-shot style={{ aspectRatio: `${r.image.width} / ${r.image.height}` }}>
            <div className={s.img} data-img>
              <Image src={r.image} alt={r.alt} fill sizes="(max-width: 900px) 100vw, 56vw" />
            </div>
            <span className={s.sheet} data-sheet aria-hidden="true" />
          </figure>
          {lenses.map((l) => (
            <Lens key={l.key} image={r.image} lens={l} className={`${s.lens} ${s[l.key]}`} sizes="(max-width: 900px) 46vw, 22vw" data-lens />
          ))}
        </div>
      </div>
    </section>
  );
}
