"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, DESKTOP_MOTION } from "@/lib/gsap";
import { useSiteMotion } from "@/lib/motion";
import { CANVAS_HOME_WORK as CANVAS_WORK } from "@/data/work";
import SectionLabel from "@/components/Common/SectionLabel";
import VideoBackground from "@/components/Common/VideoBackground";
import Button from "@/components/Common/Button";
import { StartButton } from "@/components/Common/CtaButtons";
import styles from "./WorkShowcase.module.css";

const pad = (n) => String(n).padStart(2, "0");
const COUNT = { 5: "Five", 6: "Six", 7: "Seven", 8: "Eight", 9: "Nine", 10: "Ten" };

// Each name's line arrangement on the cards, and its widest line in em (measured in the display face at
// weight 800 with the name's tracking, plus 3% slack). The name is sized to fit that line inside its own
// column, never beyond the section's original size, so it can't run into the notes or wrap a third line.
const NAME_LINES = {
  "lead-intelligence": [["Lead", "Intelligence"], 8.84],
  reelmind: [["Reelmind"], 6.42],
  "voxbook-ai": [["VoxBook AI"], 7.49],
  "tracking-crm": [["Tracking", "CRM"], 6.39],
  "branding-and-media": [["Branding &", "Media"], 7.71],
};
// Height kept for the caption under a screen (default 330px in the CSS): more for the screens that are
// taller than ~2:1 or carry a longer brief, so every card fits the pinned screen above the counter
const ROOM_PX = {};
// Frames are never narrower than 1.8:1, so every card keeps the strip's proportions; a taller screen (Tire
// Eagle's, 1.51:1) is still shown whole inside it (contain), on the frame's dark ground
const frameAr = (c) => Math.max(c.image.width / c.image.height, 1.8);
// a project without an entry: one word per line, sized for its longest word (~0.9em a letter)
const nameLines = (c) => {
  const [lines, em] = NAME_LINES[c.slug] || [c.name.split(" "), Math.max(...c.name.split(" ").map((w) => w.length)) * 0.9];
  return { lines, em: (em * 1.03).toFixed(2) };
};

/**
 * Chapter IV — Selected work. A smoke-filled title card, then a pinned horizontal gallery (the track).
 * The track opens on the studio behind the work — the Canvas Digital logo, a short introduction and a
 * way in, over the brand's icon at architectural scale — then each project's photograph settles from
 * a zoom as it slides in, names overlap the frames, a counter keeps place. Phones get a vertical
 * sequence: the same introduction first, then masked reveals.
 */
// `part`: the homepage shows the title card ("intro", Selected work) above the Sybrid launches and the
// Canvas Digital track ("track") after them; with no part, both together as before.
export default function WorkShowcase({ part }) {
  const showIntro = part !== "track", showTrack = part !== "intro";
  const ref = useRef(null);
  const { ready, scrollTo } = useSiteMotion();
  const total = CANVAS_WORK.length;
  const tweenRef = useRef(null);

  // "Explore the work": on the pinned desktop track, glide to the scroll position where the first case
  // study arrives (the track moves 1px per scrolled px); elsewhere the plain #work-first anchor does it
  const explore = (e) => {
    const st = tweenRef.current?.scrollTrigger;
    const first = ref.current?.querySelector("[data-card]");
    if (!st || !first) return;
    e.preventDefault();
    e.stopPropagation();
    scrollTo(st.start + first.offsetLeft - innerWidth * 0.08);
  };

  useGSAP(() => {
    if (!ready) return;
    const q = gsap.utils.selector(ref);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Canvas Digital opening of the track: the logo wipes in, the copy follows, the icon fades up behind
      const brand = q("[data-brand]")[0];
      if (brand) gsap.timeline({ scrollTrigger: { trigger: brand, start: "top 70%", once: true } })
        .fromTo(q("[data-brand-logo]"), { clipPath: "inset(0% 100% 0% 0%)", x: -24 }, { clipPath: "inset(0% 0% 0% 0%)", x: 0, duration: 1.5, ease: "expo.inOut" })
        .from(q("[data-brand-eyebrow]"), { y: 14, opacity: 0, duration: 0.9 }, 0.15)
        .from(q("[data-brand-rule]"), { scaleX: 0, duration: 1.2, ease: "expo.inOut" }, 0.55)
        .from(q("[data-brand-copy]"), { y: 34, opacity: 0, duration: 1.1, stagger: 0.12 }, 0.8)
        .from(q("[data-brand-act]"), { y: 24, opacity: 0, duration: 1 }, 1.05)
        .from(q("[data-brand-mark]"), { opacity: 0, scale: 0.94, duration: 2.2, ease: "power2.out" }, 0);

      // Title card: the words separate as you pass through them
      if (!q("[data-intro]")[0]) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: q("[data-intro]")[0], start: "top top", end: "bottom top", scrub: 0.6 } });
      tl.to(q("[data-big='a']"), { xPercent: -14, ease: "none" }, 0)
        .to(q("[data-big='b']"), { xPercent: 12, ease: "none" }, 0)
        .to(q("[data-intro-inner]"), { opacity: 0.1, scale: 0.94, ease: "none" }, 0);
      gsap.from(q("[data-big] > span"), { yPercent: 110, duration: 1.4, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: q("[data-intro]")[0], start: "top 70%", once: true } });
    });

    mm.add(DESKTOP_MOTION, () => {
      const wrap = q("[data-pin]")[0], track = q("[data-track]")[0], bar = q("[data-bar]")[0];
      if (!wrap) return;
      const dist = () => track.scrollWidth - innerWidth;
      const cards = q("[data-card]");
      let lefts = [];
      const measure = () => { lefts = cards.map((c) => c.offsetLeft); };
      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.9, invalidateOnRefresh: true, anticipatePin: 1,
          onRefresh: measure,
          onUpdate: (st) => {
            // only the progress bar reads --wp: set it there, not on the section (which would restyle the
            // whole gallery every scroll frame)
            bar?.style.setProperty("--wp", st.progress.toFixed(4));
            const n = q("[data-count]")[0];
            // the case study whose left edge has passed the middle of the screen (01 while the introduction shows)
            const edge = st.progress * dist() + innerWidth * 0.5;
            if (n) n.textContent = pad(Math.max(1, lefts.filter((l) => l < edge).length));
          },
        },
      });
      tweenRef.current = tween;
      measure();
      // the introduction: its copy recedes as the track carries it away, the icon behind lags at its own depth
      gsap.to(q("[data-brand-inner]"), { xPercent: -10, opacity: 0.15, ease: "none", scrollTrigger: { trigger: q("[data-brand]")[0], containerAnimation: tween, start: "left left", end: "right 30%", scrub: true } });
      gsap.fromTo(q("[data-brand-mark] span"), { xPercent: 0 }, { xPercent: 28, ease: "none", scrollTrigger: { trigger: q("[data-brand]")[0], containerAnimation: tween, start: "left left", end: "right left", scrub: true } });
      q("[data-card]").forEach((card) => {
        // the screenshot opens out of a smaller window and settles to its full frame — whole, never cropped —
        // by the time the card is well on screen; the name and notes slide in after it
        const shot = card.querySelector("[data-shot]");
        const enter = { trigger: card, containerAnimation: tween, start: "left right", end: "left 30%", scrub: true };
        gsap.fromTo(shot, { clipPath: "inset(9% 12% 9% 12% round 14px)" }, { clipPath: "inset(0% 0% 0% 0% round 14px)", ease: "none", scrollTrigger: enter });
        gsap.fromTo(shot.querySelector("img"), { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { ...enter } });
        gsap.from(card.querySelector("[data-name]"), { xPercent: 30, opacity: 0, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 90%", end: "left 40%", scrub: true } });
        gsap.from(card.querySelector("[data-notes]"), { x: 60, opacity: 0, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 80%", end: "left 35%", scrub: true } });
      });
    });

    mm.add("(max-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      q("[data-card] figure").forEach((f) =>
        gsap.fromTo(f, { clipPath: "inset(14% 8% 14% 8%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: f, start: "top 95%", end: "top 45%", scrub: 0.5 } })
      );
    });
    return () => { tweenRef.current = null; mm.revert(); };
  }, { dependencies: [ready], scope: ref });

  return (
    <section ref={ref} id={showIntro ? "work" : "canvas-work"} className={styles.section} data-chapter={showIntro ? "Work" : "Canvas Digital"} data-nav="work" {...(showIntro ? { "aria-labelledby": "work-title" } : { "aria-label": "Canvas Digital" })}>
      {showIntro && <div className={styles.intro} data-intro>
        <VideoBackground src="/videos/smoke.mp4" mobileSrc="/videos/smoke-mobile.mp4" lazyPoster poster="/videos/smoke-poster.jpg" className={styles.smoke} tint={false} />
        <div className={styles.introInner} data-intro-inner>
          <SectionLabel index="04">Selected work</SectionLabel>
          <h2 id="work-title" className={styles.big}>
            <span className={styles.bigLine} data-big="a"><span>Built to perform.</span></span>
            <span className={`${styles.bigLine} ${styles.bigRight}`} data-big="b"><span><em>Designed to be felt.</em></span></span>
          </h2>
          <p className={styles.introNote}>
            <span>({pad(total)})</span> Projects by Canvas Digital — AI products, a CRM and an agency website.
          </p>
        </div>
      </div>}

      {showTrack && <div className={styles.pin} data-pin>
        <div className={styles.track} data-track>
          {/* The track opens on the studio behind the work */}
          <div className={styles.brand} data-brand>
            <div className={styles.brandMark} data-brand-mark aria-hidden="true">
              {/* decorative: the Canvas Digital icon (logo-icon.svg, 1 kB) at architectural scale, used as a
                  mask so light falls through its shape (CSS) */}
              <span />
            </div>
            <div className={styles.brandInner} data-brand-inner>
              <SectionLabel index="06">Canvas Digital</SectionLabel>
              <p className={styles.brandEyebrow} data-brand-eyebrow><span>Presented by</span><i aria-hidden="true" />The studio behind the work</p>
              <h3 className={styles.brandLogo} data-brand-logo>
                <Image src="/images/canvas-digital/logo.svg" alt="Canvas Digital" width={539} height={246} sizes="(max-width: 600px) 80vw, 520px" />
              </h3>
              <span className={styles.brandRule} data-brand-rule aria-hidden="true" />
              <p className={styles.brandLead} data-brand-copy>
                Canvas Digital is the creative and digital studio behind every project in this reel — AI products for finding leads, running content and reading books aloud, a CRM for running the business, and a website for a global agency.
              </p>
              <p className={styles.brandNote} data-brand-copy>
                Strategy, design and engineering under one roof, so each product is built around its own problem rather than a template.
              </p>
              <div className={styles.brandActs} data-brand-act>
                <Button href="#work-first" icon="right" onClick={explore}>Explore the work</Button>
                <span className={styles.brandCount}><b>{pad(total)}</b> projects</span>
              </div>
            </div>
          </div>
          {/* every project — shown, not linked (no detail pages) */}
          {CANVAS_WORK.map((c, i) => (
            <article key={c.slug} id={i ? undefined : "work-first"} className={`${styles.card} ${i % 2 ? styles.low : ""}`} style={{ "--ar": frameAr(c).toFixed(3), "--room": ROOM_PX[c.slug] }} data-card aria-labelledby={`work-${c.slug}`}>
              {/* the full interface at its own proportions (contain): nothing on the screen is cut off */}
              <figure className={styles.shot} data-shot style={{ aspectRatio: frameAr(c).toFixed(3) }}>
                <Image src={c.image} alt={c.alt} fill sizes="(max-width: 900px) 92vw, 64vw" placeholder="blur" />
              </figure>
              <div className={styles.meta}>
                <div className={styles.metaMain}>
                  <p className={styles.kick}><span>{pad(i + 1)}</span><span>{c.kind}</span><span>Canvas Digital</span></p>
                  <h3 id={`work-${c.slug}`} className={styles.name} style={{ "--em": nameLines(c).em }} data-name>
                    {nameLines(c).lines.map((l) => <span key={l} className={styles.nameLine}>{l} </span>)}
                  </h3>
                </div>
                <div className={styles.notes} data-notes>
                  <p className={styles.brief}>{c.brief}</p>
                  <p className={styles.tags}>{c.features}</p>
                </div>
              </div>
            </article>
          ))}
          <div className={styles.outro}>
            <p className={styles.outroText}>{COUNT[total] || total} projects, {(COUNT[total] || String(total)).toLowerCase()} different problems. <em>Yours could be next.</em></p>
            {/* the next step for a new brief, and the full portfolio for anyone still looking */}
            <div className={styles.outroActs}>
              <StartButton>Start a project</StartButton>
              <Button href="/case-studies" variant="text" icon="right">View case studies</Button>
            </div>
          </div>
        </div>
        <div className={styles.hud} aria-hidden="true">
          <span><b data-count>01</b> / {pad(total)}</span>
          <span className={styles.bar} data-bar><i /></span>
          <span>Scroll to browse</span>
        </div>
      </div>}
    </section>
  );
}
