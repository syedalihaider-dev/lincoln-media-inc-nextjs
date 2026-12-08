"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { useScene, MOTION } from "@/components/ServicePage/scene";
import { CS_PAGE, ROOMS, LAUNCHES, STUDIO } from "@/data/case-studies";
import c from "../common.module.css";
import s from "./Index.module.css";

// Letters grouped by word (so long names can still wrap between words), each able to roll over
const Letters = ({ text }) => {
  let n = 0;
  return text.split(" ").map((word, w) => (
    <span key={w}>
      {w > 0 && " "}
      <span className={s.wordGroup}>
        {[...word].map((ch) => {
          const i = n++;
          return <span key={i} className={s.ch} style={{ "--i": i }}><span>{ch}</span><span aria-hidden="true">{ch}</span></span>;
        })}
      </span>
    </span>
  ));
};

/**
 * The collection — every room on one wall, as a typographic index. On a mouse, the screenshot of
 * whichever name you point at follows the cursor, swapping with a short wipe; the name rolls its
 * letters and slides forward while the others step back. Canvas Digital's projects have no pages of
 * their own, so their rows are not links; below them, Sybrid's product launches each link to their
 * page under /launches (keyboard focus on those shows the same preview).
 * Touch screens: each row carries its own thumbnail.
 */
export default function Index() {
  const ref = useRef(null);
  const pv = useRef(null);
  const [near, setNear] = useState(false);
  const d = CS_PAGE.index;

  // the preview is fixed to the viewport, so its photographs only mount once the collection is close
  // (and only where there is a cursor to follow)
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (min-width: 901px)").matches) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "800px 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const items = [
    ...ROOMS.map((r) => ({ key: r.slug, name: r.name, a: r.kind, b: STUDIO, c: r.features, href: null, image: r.image, alt: r.alt, launch: false })),
    ...LAUNCHES.map((l) => ({ key: l.name, name: l.name, a: l.kind, b: "Sybrid", c: l.tags, href: l.href, image: l.image, alt: `${l.name} — ${l.kind}`, launch: true })),
  ];

  useScene(ref, (mm, root) => {
    const q = gsap.utils.selector(root);
    mm.add(MOTION, () => {
      q("[data-row]").forEach((row) => {
        gsap.fromTo(row.querySelector("[data-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: row, start: "top 92%", once: true } });
        gsap.fromTo(row.querySelector("[data-name]"), { xPercent: -6, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 1.2, delay: 0.15, scrollTrigger: { trigger: row, start: "top 92%", once: true } });
      });
    });
    mm.add("(hover: hover) and (pointer: fine) and (min-width: 901px)", () => {
      const el = pv.current;
      const x = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3" }), y = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3" });
      const rot = gsap.quickTo(el, "rotate", { duration: 0.9, ease: "power3" });
      let lx = 0;
      const move = (e) => { const at = place(e.clientX, e.target.closest?.("[data-row]")?.getBoundingClientRect()); x(at.x); y(at.y); rot(gsap.utils.clamp(-6, 6, (e.clientX - lx) * 0.3)); lx = e.clientX; };
      root.addEventListener("pointermove", move);
      return () => root.removeEventListener("pointermove", move);
    });
  });

  // Where the preview sits (its top-left corner) for a pointer at x over a row: centred on the pointer
  // and kept on screen, it floats just above the row being read — over the rows already dimmed — so
  // that name and its notes stay clear; near the top of the screen it drops just below the row instead.
  const last = useRef(null);
  const place = (cx, row) => {
    const el = pv.current;
    const w = el?.offsetWidth || 440, h = el?.offsetHeight || 300, gap = 28, edge = 16, top = 90; // gap clears the slight tilt
    const r = row || last.current || { top: innerHeight / 2, bottom: innerHeight / 2 };
    last.current = r;
    const x = gsap.utils.clamp(edge, innerWidth - w - edge, cx - w * 0.5);
    const y = r.top - gap - h >= top ? r.top - gap - h : Math.min(r.bottom + gap, innerHeight - h - edge);
    return { x, y };
  };

  // show one photograph in the cursor preview (DOM only — no React renders on hover)
  const show = (key, at) => {
    const el = pv.current;
    if (!el) return;
    el.querySelectorAll("[data-shot]").forEach((n) => n.classList.toggle(s.on, n.dataset.shot === key));
    el.classList.toggle(s.live, !!key);
    if (at && key) { const p = place(at.x, at.row); gsap.set(el, { x: p.x, y: p.y }); }
  };
  const focusAt = (e) => { const r = e.currentTarget.getBoundingClientRect(); return { x: r.left + r.width * 0.68, row: e.currentTarget.closest("[data-row]").getBoundingClientRect() }; };

  const rows = (list) => list.map((it) => {
    const inner = (
      <>
        {/* what the link opens, for screen readers (its visible text stays its accessible name) */}
        {it.href && <span className="lm-sr-only">View the Sybrid launch: </span>}
        <span className={s.thumb} aria-hidden="true"><Image src={it.image} alt="" fill sizes="96px" /></span>
        <span className={`${c.name} ${s.name}`}><span className={s.nameIn} data-name><Letters text={it.name} /></span></span>
        <span className={s.meta}><span>{it.a}</span><span>{it.b}</span></span>
        <span className={s.services}>{it.c}</span>
        <span className={s.arrow} aria-hidden="true">{it.href ? "→" : ""}</span>
      </>
    );
    const hover = { onPointerEnter: (e) => e.pointerType === "mouse" && show(it.key) };
    return (
    <li key={it.key} className={s.row} data-row>
      {it.href ? (
        <a href={it.href} className={s.link} {...hover} onFocus={(e) => show(it.key, focusAt(e))} onBlur={() => show(null)}>{inner}</a>
      ) : (
        <div className={`${s.link} ${s.still}`} {...hover}>{inner}</div>
      )}
      <i className={s.rule} data-rule aria-hidden="true" />
    </li>
    );
  });

  return (
    <section ref={ref} id="collection" className={s.index} aria-labelledby="collection-title" data-room-stop>
      <header className={s.head}>
        <p className={s.kicker}>{d.kicker}</p>
        <h2 id="collection-title" className={`${c.name} ${s.title}`}>{d.title}</h2>
      </header>

      <ul className={s.list} onPointerLeave={() => show(null)}>{rows(items.filter((i) => !i.launch))}</ul>

      <h3 className={s.sub}>{d.launchesTitle}</h3>
      <ul className={`${s.list} ${s.small}`} onPointerLeave={() => show(null)}>{rows(items.filter((i) => i.launch))}</ul>

      <div ref={pv} className={s.preview} aria-hidden="true">
        {near && items.map((it) => (
          <span key={it.key} className={s.shot} data-shot={it.key} style={{ "--ar": (it.image.width / it.image.height).toFixed(3) }}>
            <Image src={it.image} alt="" fill sizes="440px" />
          </span>
        ))}
      </div>
    </section>
  );
}
