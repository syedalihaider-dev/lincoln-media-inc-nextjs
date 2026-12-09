"use client";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { gsap, ScrollTrigger, useGSAP, ANY_MOTION, DESKTOP_MOTION } from "@/lib/gsap";
import { useMediaQuery, useReducedMotion, useSiteMotion } from "@/lib/motion";
import { HERO } from "@/data/home";
import { SITE } from "@/data/site";
import Button from "@/components/Common/Button";
import { ChatButton } from "@/components/Common/CtaButtons";
import { gatesOpened } from "@/components/Common/HydrateGate";
import styles from "./Hero.module.css";

// WebGL corridor is client-only and loaded after the page is interactive
const loadHeroScene = () => import("./HeroScene");
const HeroScene = dynamic(loadHeroScene, { ssr: false, loading: () => null });
// The homepage (and this scene) opens only after the visitor acts on the intro (enter, skip, a deep link),
// so the visitor's first interaction warms the 3D chunks (three.js + R3F) — downloaded while the intro
// plays or the curtain opens, never during page load.
const WARM = ["pointerdown", "keydown", "touchstart"];

const lerp = (a, b, t) => a + (b - a) * t;

// The desktop pin: the corridor flight takes the first 1.0 of the timeline (over 190% of a screen, as
// before), the hand-over to the About chapter the remaining 0.45 — so the pin grows by the same proportion
const FLIGHT = 1;
const OUT = 0.45;
const PIN = Math.round(190 * (FLIGHT + OUT) / FLIGHT);

// The CSS matrix3d that lays a w×h box (top-left at 0,0) exactly onto the quad q — its corners TL, TR,
// BR, BL in px — with true perspective (a projective map: Heckbert's square-to-quad)
function boxToQuad(w, h, q) {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / det, k = (dx1 * dy3 - dx3 * dy1) / det;
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3, d = y1 - y0 + g * y1, e = y3 - y0 + k * y3;
  return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${k / h},0,0,1,0,${x0},${y0},0,1)`;
}

// "Replay intro": the guided AI intro is the page itself (app.js), so it is replayed by loading the
// homepage fresh with ?intro=replay. The page's boot script (Intro/introParts.js) then shows the guide
// once even to a visitor who skipped it before, and drops the parameter, so a refresh after that opens
// straight on the homepage again. The stored "skipped" choice (localStorage) is never touched.
function replayIntro(e) {
  const btn = e.currentTarget;
  if (btn.dataset.busy) return;
  btn.dataset.busy = "1";
  // a short fade to the intro's own ink before the page changes, so the hand-over is a dissolve
  const veil = document.createElement("div");
  veil.style.cssText = "position:fixed;inset:0;z-index:2147483000;background:#03050b;opacity:0;transition:opacity .55s cubic-bezier(.65,0,.35,1);pointer-events:all";
  document.body.appendChild(veil);
  requestAnimationFrame(() => requestAnimationFrame(() => { veil.style.opacity = "1"; }));
  setTimeout(() => location.assign("/?intro=replay"), 560);
}

/**
 * Chapter 01 — Entering. The AI guide's orb from the intro stays on stage; around it hangs a corridor
 * of the studio's own work in 3D. Scrolling pins the stage and flies the camera down the corridor
 * toward the orb while the headline breaks apart — the visitor literally travels into the work.
 */
export default function Hero() {
  const ref = useRef(null);
  const counter = useRef(null);
  const scene = useRef({ progress: 0, arrive: 1, px: 0, py: 0, portal: 0, about: 0 });
  const { ready, entranceDelay } = useSiteMotion();
  const reduced = useReducedMotion();
  const compact = useMediaQuery("(max-width: 900px)");

  useEffect(() => {
    if (reduced) return;
    if (ready || gatesOpened()) { loadHeroScene(); return; }
    const opts = { capture: true, passive: true };
    const warm = () => { WARM.forEach((t) => removeEventListener(t, warm, opts)); loadHeroScene(); };
    WARM.forEach((t) => addEventListener(t, warm, opts));
    return () => WARM.forEach((t) => removeEventListener(t, warm, opts));
  }, [ready, reduced]);

  useGSAP(() => {
    if (!ready) return;
    const q = gsap.utils.selector(ref);
    const s = scene.current;
    const mm = gsap.matchMedia();

    // Desktop: the About chapter (#stories, the real section) is the corridor's last plate, in place of
    // that plate's picture. HeroScene projects the plate to the screen every frame (s.onAbout); the
    // section's first screen is laid onto it with a perspective transform, so it hangs in the corridor
    // among the pictures (behind the hero's canvas, so nearer plates pass in front of it). At the end of
    // the flight it comes off the wall to the centre as the final scene, the corridor dissolves around
    // it, and it zooms from the centre until it fills the frame. The section overlaps the hero's last
    // screen (a negative margin, desktop only), and while the hero is pinned it is held on the hero's
    // frame — so when it fills the frame it is exactly where the page puts it, and the page scrolls on.
    // Nothing is duplicated or replaced: one section, transformed, then left exactly as it is.
    const aboutPlate = (hero, trigger) => {
      const next = document.getElementById("stories");
      const panel = next?.querySelector("[data-panel]");
      if (!next || !panel) return null;
      let frameH = 0, panelH = 0, top = Infinity, live = false, seen = false;
      let held = false, plated = false, behind = false;
      // the hero's own height (Hero.module.css .hero), as CSS, so it follows every resize by itself
      const overlap = () => { frameH = hero.offsetHeight; next.style.marginTop = "calc(-1 * max(100svh, 600px))"; };
      const unhold = () => { if (held) { held = false; next.style.transform = ""; } };
      const unplate = () => {
        if (!plated) return;
        plated = false;
        const st = panel.style;
        st.transform = st.transformOrigin = st.clipPath = st.opacity = st.visibility = st.willChange = "";
      };
      const layer = (b) => { if (b !== behind) { behind = b; next.style.zIndex = b ? "-1" : ""; } };
      // scroll side, in the same frame as the scroll: while the hero is pinned, keep the section's top on
      // the hero's frame (only once the plate is in view, so the page is measured as it is otherwise)
      const sync = () => {
        const t = trigger();
        if (!t) return;
        top = t.end - t.scroll(); // where the page has the section's top now
        if (top > 0 && live && seen) { held = true; next.style.transform = `translate3d(0, ${-top}px, 0)`; }
        else unhold();
      };
      // frame side: lay the section's first screen onto the plate
      s.onAbout = (quad, o, k, z, w, h) => {
        live = true;
        seen = o > 0.002;
        sync();
        if ((k >= 1 && z >= 0.999) || top < -0.25 * frameH || (top > 0 && !held)) { unplate(); layer(false); return; }
        plated = true;
        layer(k < 1); // in the corridor: behind the hero's canvas; the final scene: in front
        const st = panel.style;
        st.willChange = "transform, opacity";
        st.transformOrigin = "0 0";
        st.transform = boxToQuad(w, h, quad);
        st.clipPath = `inset(0 0 ${Math.max(0, panelH - h)}px 0)`; // the section's first screen only
        st.opacity = String(o);
        st.visibility = seen ? "" : "hidden";
      };
      const reset = () => { unhold(); unplate(); layer(false); };
      return {
        sync,
        refreshInit: () => { reset(); overlap(); }, // measured as the page is, with the overlap
        refresh: () => { panelH = panel.offsetHeight; sync(); },
        init: overlap,
        kill: () => { delete s.onAbout; reset(); next.style.marginTop = ""; },
      };
    };

    mm.add(ANY_MOTION, () => {
      // Entrance: the camera flies in from behind while the headline rises out of its masks
      const tl = gsap.timeline({ delay: entranceDelay });
      tl.fromTo(s, { arrive: 1 }, { arrive: 0, duration: 3.2, ease: "expo.out" }, 0)
        .from(q("[data-line] > span"), { yPercent: 118, duration: 1.6, stagger: 0.1, ease: "expo.out" }, 0.1)
        .from(q("[data-hair]"), { scaleX: 0, duration: 1.8, ease: "expo.inOut" }, 0.3)
        .from(q("[data-fade]"), { y: 20, opacity: 0, duration: 1.1, stagger: 0.07, ease: "expo.out" }, 0.6);
    });

    // Desktop: pin the stage and travel down the corridor
    mm.add(DESKTOP_MOTION, () => {
      const orb = (p) => window.LM?.blob(lerp(2.45, 0, p), lerp(0.12, -0.1, p), lerp(1.55, 3.6, p));
      let tl = null;
      const about = aboutPlate(ref.current, () => tl?.scrollTrigger);
      about?.init();
      tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: `+=${PIN}%`,
          pin: true,
          scrub: 0.9,
          onUpdate: (self) => {
            // depth and the orb follow the corridor flight only (the first part of the pin)
            const flight = Math.min(1, (self.progress * (FLIGHT + OUT)) / FLIGHT);
            if (counter.current) counter.current.textContent = String(Math.round(flight * 100)).padStart(3, "0");
            if (self.isActive) orb(flight);
            about?.sync();
          },
          onRefreshInit: () => about?.refreshInit(),
          onRefresh: () => about?.refresh(),
        },
      });
      tl.to(s, { progress: 1, duration: 1 }, 0)
        .to(q("[data-line='1']"), { xPercent: -40, opacity: 0, duration: 0.3 }, 0)
        .to(q("[data-line='2']"), { xPercent: -28, opacity: 0, duration: 0.34 }, 0)
        .to(q("[data-line='3']"), { xPercent: 22, letterSpacing: "0.12em", opacity: 0, duration: 0.38 }, 0)
        .to(q("[data-line='4']"), { yPercent: -80, opacity: 0, duration: 0.3 }, 0.04)
        .to(q("[data-foot] > *:not([data-keep])"), { y: 40, opacity: 0, duration: 0.18, stagger: 0.02 }, 0)
        .fromTo(q("[data-word]"), { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.12, stagger: 0.025 }, 0.42)
        .to(q("[data-statement]"), { scale: 1.08, duration: 0.3 }, 0.6)
        .to(q("[data-statement]"), { opacity: 0, filter: "blur(6px)", duration: 0.12 }, 0.88);

      // The hand-over: as the camera arrives, the About plate comes off its place on the right-hand wall
      // and opens straight out to fill the frame (0.84–1.41) — one movement, no stop at the centre — the
      // corridor dissolving around it; it holds there to the end of the pin, where the page takes over.
      // (portal and about run together: HeroScene AboutPlate eases position, squaring and size as one.)
      tl.to(s, { portal: 1, about: 1, duration: 0.57, ease: "power2.inOut" }, 0.84)
        .to(q("[data-scene], [data-shade], [data-hair]"), { opacity: 0, duration: 0.14, ease: "power1.inOut" }, 1.0)
        .to({}, { duration: 0.0001 }, FLIGHT + OUT - 0.0001); // the timeline spans the whole pin
      ScrollTrigger.refresh(); // the sections below follow the overlap

      const move = (e) => { s.px = e.clientX / innerWidth - 0.5; s.py = e.clientY / innerHeight - 0.5; };
      addEventListener("pointermove", move);
      return () => { removeEventListener("pointermove", move); about?.kill(); s.progress = 0; s.portal = 0; s.about = 0; };
    });

    // Phones and tablets: no pin — the corridor drifts as the hero scrolls away
    mm.add("(max-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.to(s, { progress: 0.32, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: 0.6 } });
      gsap.to(q("[data-title]"), { yPercent: -14, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, { dependencies: [ready], scope: ref, revertOnUpdate: true });

  const words = "Built to be felt, not just seen.".split(" ");

  return (
    <section ref={ref} id="home" className={styles.hero} data-chapter="Home" data-nav="home" data-orb="2.45,0.12,1.55" aria-labelledby="hero-title">
      <div className={styles.scene} data-scene aria-hidden="true">
        {ready && !reduced && <HeroScene state={scene} compact={compact} />}
      </div>
      <div className={styles.shade} data-shade aria-hidden="true" />

      <div className={styles.meta} data-fade>
        <span>{SITE.city}</span>
        <span className={styles.avail}><i aria-hidden="true" />Available for new projects</span>
        <button type="button" className={styles.replay} onClick={replayIntro} aria-label="Replay the AI intro">
          <span className={styles.replayMark} aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M19.2 9.4A7.6 7.6 0 1 0 19.6 14" /><path d="M20 4.6v5.2h-5.2" /></svg>
          </span>
          <span className={styles.replayText}>Replay intro</span>
        </button>
      </div>

      <h1 id="hero-title" className={styles.title} data-title>
        <span className={`${styles.line} ${styles.kicker}`} data-line="1"><span>We create</span></span>
        <span className={styles.line} data-line="2"><span>Digital</span></span>
        <span className={`${styles.line} ${styles.accent}`} data-line="3"><span>Experiences</span></span>
        <span className={`${styles.line} ${styles.soft}`} data-line="4"><span>that move people.</span></span>
      </h1>

      {/* Revealed mid-flight, at the heart of the corridor */}
      <p className={styles.statement} data-statement aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className={styles.wordMask}><span data-word>{w}</span></span>
        ))}
      </p>

      <div className={styles.foot} data-foot>
        <span className={styles.hair} data-hair data-keep aria-hidden="true" />
        <p className={styles.lede} data-fade>{HERO.lede}</p>
        <div className={styles.ctas} data-fade>
          <Button href="/contact-us#contact-form">Start a project</Button>
          <Button href="#work" variant="outline" icon="down">View work</Button>
          <ChatButton variant="text">Let&apos;s discuss your project</ChatButton>
        </div>
        <div className={styles.hud} data-fade aria-hidden="true">
          <span className={styles.depth}>Scroll to enter <b ref={counter}>000</b></span>
        </div>
      </div>

    </section>
  );
}
