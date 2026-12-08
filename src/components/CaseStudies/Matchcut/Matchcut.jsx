"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { useScene, PIN, SMALL } from "@/components/ServicePage/scene";
import { CS_PAGE, ROOM, room as roomOf } from "@/data/case-studies";
import { Kicker, Facts, Chars, Lens, wordFit } from "../parts";
import c from "../common.module.css";
import s from "./Matchcut.module.css";

/**
 * Room VIII — Tire Eagle App. A match cut: the room opens in Tire Eagle's own yellow with its name set
 * huge in ink. Scrolling, the name lifts away and the whole yellow field shrinks, on a curve, into
 * exactly the app's yellow header bar — the dashboard appears beneath it in a dark room — then the wall
 * label comes up beside it and two lenses lift out of the charts (cost analysis, lifecycle tracking).
 * Pinned on desktop; phones get the yellow title card, then the screen and its lenses.
 */
export default function Matchcut() {
  const ref = useRef(null);
  const r = roomOf(ROOM.matchcut);
  const { bar, lenses } = CS_PAGE.matchcut;
  const words = r.name.split(" ");
  const cover = [words.slice(0, -1).join(" "), words.at(-1)];

  useScene(ref, (mm, root) => {
    const q = gsap.utils.selector(root);

    mm.add(PIN, () => {
      const stage = q("[data-stage]")[0], shot = q("[data-shot]")[0];
      // where the header bar is, relative to the stage (measured at every refresh)
      const geo = () => {
        const a = stage.getBoundingClientRect(), b = shot.getBoundingClientRect();
        return { x: b.left - a.left, y: b.top - a.top, sx: b.width / a.width, sy: (b.height * bar) / a.height };
      };
      gsap.from(q("[data-cover-line]"), { yPercent: 110, duration: 1.3, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: stage, start: "top 75%", once: true } });
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: stage, start: "top top", end: "+=260%", pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true } });
      tl.to(q("[data-cover]"), { y: () => -innerHeight * 0.18, opacity: 0, duration: 0.18 }, 0.06)
        .fromTo(q("[data-block]"), { x: 0, y: 0, scaleX: 1, scaleY: 1 }, { x: () => geo().x, y: () => geo().y, scaleX: () => geo().sx, scaleY: () => geo().sy, duration: 0.34, ease: "power3.inOut" }, 0.16)
        .fromTo(q("[data-shot]"), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.36)
        .fromTo(q("[data-img]"), { scale: 1.08 }, { scale: 1, duration: 0.3 }, 0.36)
        .to(q("[data-block]"), { opacity: 0, duration: 0.06 }, 0.52)
        .fromTo(q("[data-char]"), { yPercent: 110 }, { yPercent: 0, stagger: 0.008, duration: 0.12, ease: "power3.out" }, 0.5)
        .fromTo(q("[data-reveal]"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.03, duration: 0.12 }, 0.56)
        .fromTo(q("[data-lens]"), { y: (i) => innerHeight * (0.4 + i * 0.15), opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.26, ease: "power2.out" }, 0.64);
    });

    mm.add(SMALL, () => {
      gsap.from(q("[data-cover-line]"), { yPercent: 110, duration: 1.2, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: q("[data-cover]")[0], start: "top 85%", once: true } });
      gsap.fromTo(q("[data-shot]"), { clipPath: "inset(0% 0% 92% 0% round 10px)" }, { clipPath: "inset(0% 0% 0% 0% round 10px)", ease: "none", scrollTrigger: { trigger: q("[data-shot]")[0], start: "top 85%", end: "center 50%", scrub: 0.5 } });
      q("[data-lens]").forEach((l) => gsap.from(l, { y: 60, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: l, start: "top 90%", once: true } }));
    });
  });

  return (
    <section ref={ref} id={`room-${r.slug}`} className={s.matchcut} aria-labelledby={`room-${r.slug}-title`} data-room-anchor={r.slug} data-room-offset="1.75">
      <div className={s.stage} data-stage>
        {/* the yellow field: on desktop it becomes the app's header bar */}
        <span className={s.block} data-block aria-hidden="true" />
        <div className={s.cover} data-cover aria-hidden="true">
          <p className={s.coverKick}>{r.kind}</p>
          <p className={s.coverName}>{cover.map((l) => <span key={l} className={s.coverLine}><span data-cover-line>{l}</span></span>)}</p>
        </div>

        <div className={s.copy}>
          <div data-reveal><Kicker room={r} /></div>
          <h2 id={`room-${r.slug}-title`} className={`${c.name} ${s.title}`} style={wordFit(r.name)}><Chars text={r.name} /></h2>
          <p className={s.brief} data-reveal>{r.brief}</p>
          <div data-reveal><Facts room={r} className={s.facts} /></div>
        </div>

        <div className={s.media}>
          <figure className={s.shot} data-shot style={{ aspectRatio: `${r.image.width} / ${r.image.height}` }}>
            <div className={s.img} data-img><Image src={r.image} alt={r.alt} fill sizes="(max-width: 900px) 100vw, 56vw" /></div>
          </figure>
          {lenses.map((l) => (
            <Lens key={l.key} image={r.image} lens={l} className={`${s.lens} ${s[l.key]}`} sizes="(max-width: 900px) 46vw, 24vw" data-lens />
          ))}
        </div>
      </div>
    </section>
  );
}
