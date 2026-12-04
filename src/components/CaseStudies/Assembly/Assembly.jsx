"use client";
import { useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/motion";
import { useScene, PIN, SMALL } from "@/components/ServicePage/scene";
import { CS_PAGE, ROOM, room as roomOf } from "@/data/case-studies";
import { Kicker, Facts } from "../parts";
import c from "../common.module.css";
import s from "./Assembly.module.css";

const AssemblyScene = dynamic(() => import("./AssemblyScene"), { ssr: false });
const SLICES = 9;

/**
 * Room III — Reelmind. The one room in 3D: a dashboard that gathers scattered content into one view.
 * The screenshot arrives in nine scattered slices (WebGL, desktop) and settles into one image as you
 * scroll; a ghost of the name slides behind it, the real name comes forward through depth, and the
 * brief's key words (CS_PAGE.assembly.lit) light up once it is whole.
 * Phones and tablets get the same assembly in CSS slices; reduced motion shows the finished image.
 */
export default function Assembly() {
  const ref = useRef(null);
  const progress = useRef(0);
  const r = roomOf(ROOM.assembly);
  const desktop = useMediaQuery(PIN);
  const aspect = r.image.width / r.image.height;
  // the brief around the words that light up
  const lit = CS_PAGE.assembly.lit;
  const at = r.brief.indexOf(lit);
  const [head, calm, tail] = at < 0 ? [r.brief, "", ""] : [r.brief.slice(0, at), lit, r.brief.slice(at + lit.length)];
  const words = (text, k, props = {}) => text.trim() ? text.trim().split(" ").map((w, i) => <span key={k + i} className={c.wmask}><span data-word {...props}>{w}</span></span>) : null;

  useScene(ref, (mm, root) => {
    const q = gsap.utils.selector(root);

    mm.add(PIN, () => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: q("[data-stage]")[0], start: "top top", end: "+=240%", pin: true, scrub: 0.6, anticipatePin: 1,
          onUpdate: (st) => { progress.current = st.progress; },
        },
      });
      tl.fromTo(q("[data-ghost]"), { xPercent: 8 }, { xPercent: -42, duration: 1 }, 0)
        .fromTo(q("[data-near]"), { scale: 1.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.42 }, 0.08)
        .fromTo(q("[data-kick]"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.12 }, 0.3)
        .fromTo(q("[data-word]"), { yPercent: 110 }, { yPercent: 0, stagger: 0.012, duration: 0.12 }, 0.38)
        .to(q("[data-calm]"), { color: "#36e4d0", duration: 0.1 }, 0.72)
        .fromTo(q("[data-fact]"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.03, duration: 0.12 }, 0.74);
    });

    mm.add(SMALL, () => {
      const slices = q("[data-slice]");
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: q("[data-css]")[0], start: "top 95%", end: "center 45%", scrub: 0.6 } });
      slices.forEach((el, i) => {
        const dir = i % 2 ? 1 : -1;
        tl.fromTo(el, { yPercent: dir * (18 + (i % 3) * 10), rotateY: dir * 38, z: (i % 3) * -90, opacity: 0.35 }, { yPercent: 0, rotateY: 0, z: 0, opacity: 1 }, 0);
      });
      tl.fromTo(q("[data-ghost]"), { xPercent: 10 }, { xPercent: -30 }, 0);
      gsap.from(q("[data-word]"), { yPercent: 110, stagger: 0.03, duration: 0.9, scrollTrigger: { trigger: q("[data-brief]")[0], start: "top 88%", once: true } });
      gsap.to(q("[data-calm]"), { color: "#36e4d0", duration: 0.6, scrollTrigger: { trigger: q("[data-brief]")[0], start: "top 60%", toggleActions: "play none none reverse" } });
    });
  });

  return (
    <section ref={ref} id={`room-${r.slug}`} className={s.assembly} aria-labelledby={`room-${r.slug}-title`} data-room-anchor={r.slug} data-room-offset="0.9">
      <div className={s.stage} data-stage>
        <p className={`${c.name} ${s.ghost}`} aria-hidden="true"><span data-ghost>{r.name}</span></p>

        <div className={s.visual}>
          {desktop ? (
            <AssemblyScene src={r.image.src} progress={progress} aspect={aspect} />
          ) : (
            <div className={s.css} data-css role="img" aria-label={r.alt} style={{ aspectRatio: aspect.toFixed(3) }}>
              {Array.from({ length: SLICES }, (_, i) => (
                <span key={i} className={s.slice} data-slice style={{ "--i": i, "--n": SLICES }}>
                  <Image src={r.image} alt="" fill sizes="100vw" style={{ objectPosition: `${(i / (SLICES - 1)) * 100}% 50%` }} />
                </span>
              ))}
            </div>
          )}
          {/* crawlable, and the image for anyone without WebGL */}
          {desktop && <span className={c.sr}>{r.alt}</span>}
        </div>

        <div className={s.copy}>
          <div data-kick><Kicker room={r} /></div>
          <h2 id={`room-${r.slug}-title`} className={`${c.name} ${s.title}`}><span data-near className={s.near}>{r.name}</span></h2>
          <p className={s.brief} data-brief>
            <span className={c.sr}>{r.brief}</span>
            <span aria-hidden="true">
              {words(head, "h")}
              {words(calm, "c", { "data-calm": "" })}
              {words(tail, "t")}
            </span>
          </p>
          <Facts room={r} item="data-fact" className={s.facts} />
        </div>
      </div>
    </section>
  );
}
