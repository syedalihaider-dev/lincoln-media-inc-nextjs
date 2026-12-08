"use client";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useSiteMotion } from "@/lib/motion";

// The pinned scene runs only where the CSS lays the canvas over the hero (same query as the stylesheet)
const QUERIES = {
  motion: "(prefers-reduced-motion: no-preference)",
  pin: "(min-width: 1025px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
};

/**
 * /canvas-digital's only client code. ONE matchMedia context, triggers created in document order (the
 * pinned title scene first, so its spacing is in place before anything below is measured); revert()
 * removes every tween, trigger and split. Transform, opacity, clip-path and one SVG fill only.
 */
export default function CanvasMotion() {
  const { ready, scrollTo } = useSiteMotion();

  useGSAP(() => {
    const root = document.querySelector("[data-canvas]");
    if (!ready || !root) return;
    const q = gsap.utils.selector(root);
    const one = (sel) => root.querySelector(sel);
    const mm = gsap.matchMedia();

    mm.add(QUERIES, (ctx) => {
      const { motion, pin, desktop } = ctx.conditions;
      if (!motion) return;
      const cleanups = [];

      /* ---------- 01 · The canvas opens (pinned, desktop) ---------- */
      if (pin) {
        const stage = one("[data-stage]");
        const frame = one("[data-frame]");
        // layout boxes relative to the stage — offsets ignore transforms, so they stay true mid-scene
        const box = (el) => {
          let x = 0, y = 0, n = el;
          while (n && n !== stage) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
          return { x, y, w: el.offsetWidth, h: el.offsetHeight };
        };
        // each bracket flies from its place in the icon to its corner of the open canvas
        const flight = (k) => {
          const p = one(`[data-piece="${k}"]`), t = one(`[data-target="${k}"]`);
          return {
            x: () => box(t).x - box(p).x,
            y: () => box(t).y - box(p).y,
            scale: () => box(t).w / box(p).w,
          };
        };
        // the canvas starts as a point inside the icon
        const closed = () => {
          const f = box(frame), W = stage.offsetWidth, H = stage.offsetHeight;
          const cx = f.x + f.w * 0.5, cy = f.y + f.h * 0.55;
          return `inset(${cy}px ${W - cx}px ${H - cy}px ${cx}px)`;
        };

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: stage, start: "top top", end: "+=150%", pin: true, scrub: 0.7, invalidateOnRefresh: true },
        });
        tl.to(one("[data-hero]"), { x: -60, opacity: 0, duration: 0.3 }, 0)
          .to(root.querySelectorAll("[data-stage] > p"), { opacity: 0, duration: 0.2 }, 0) // the tagline
          .fromTo(one("[data-canvas-panel]"), { clipPath: closed }, { clipPath: "inset(0px 0px 0px 0px)", duration: 0.5, ease: "power3.inOut" }, 0.1)
          .to(one('[data-piece="l"]'), { ...flight("l"), duration: 0.55, ease: "power3.inOut" }, 0.05)
          .to(one('[data-piece="r"]'), { ...flight("r"), duration: 0.55, ease: "power3.inOut" }, 0.05)
          .fromTo(one("[data-bracket-ink]"), { fill: "#f4f4f0" }, { fill: "#0b0b0b", duration: 0.2 }, 0.38)
          .fromTo(q("[data-studio-line]"), { yPercent: 110 }, { yPercent: 0, duration: 0.25, stagger: 0.06, ease: "power3.out" }, 0.55)
          .fromTo(one("[data-studio-side]"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.2 }, 0.72)
          .to({}, { duration: 0.12 }); // a beat to read before the canvas scrolls on

        // "Step onto the canvas" glides to the end of the scene (the open canvas), not to the stage's top
        const btn = one('a[href="#studio"]');
        const onClick = (e) => { e.preventDefault(); e.stopPropagation(); scrollTo(tl.scrollTrigger.end + 2); };
        btn?.addEventListener("click", onClick);
        cleanups.push(() => btn?.removeEventListener("click", onClick));
      } else {
        // the canvas is simply the next section: its title sets line by line
        gsap.from(q("[data-studio-line]"), { yPercent: 110, duration: 1.3, stagger: 0.1, scrollTrigger: { trigger: one("[data-canvas-panel]"), start: "top 70%", once: true } });
      }

      /* ---------- 02 · Capabilities: the yellow box is laid, then its list is drawn down ---------- */
      q("[data-group]").forEach((g) => {
        gsap.timeline({ scrollTrigger: { trigger: g, start: "top 82%", once: true } })
          .fromTo(g.querySelector("[data-box]"), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "expo.inOut" })
          .fromTo(g.querySelectorAll("[data-item]"), { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, stagger: 0.07, ease: "expo.out" }, 0.45);
      });

      /* ---------- 03 · The wall: each work is uncovered on the brand's diagonal; depth on desktop ---------- */
      const wallTitle = one("#cd-work");
      SplitText.create(wallTitle, {
        type: "lines", mask: "lines", autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { yPercent: 110, duration: 1.3, stagger: 0.1, scrollTrigger: { trigger: wallTitle, start: "top 85%", once: true } }),
      });
      const DEPTH = [40, 110, 70, 130, 50, 90, 120, 60];
      q("[data-hung]").forEach((li, n) => {
        const frame = li.querySelector("[data-work-frame]");
        gsap.timeline({ scrollTrigger: { trigger: li, start: "top 84%", once: true } })
          .fromTo(frame, { clipPath: "polygon(0% 0%, 0% 0%, -40% 100%, 0% 100%)" }, { clipPath: "polygon(0% 0%, 140% 0%, 100% 100%, 0% 100%)", duration: 1.5, ease: "expo.inOut" })
          .fromTo(li.querySelector("[data-work-img]"), { scale: 1.18 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0.2);
        if (desktop) gsap.fromTo(li, { y: DEPTH[n % DEPTH.length] }, { y: -DEPTH[n % DEPTH.length], ease: "none", scrollTrigger: { trigger: li, start: "top bottom", end: "bottom top", scrub: true } });
      });

      /* ---------- 04 · Ecosystem index rules in; the last line sets ---------- */
      gsap.fromTo(q("[data-index-row]"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, stagger: 0.12, ease: "expo.inOut", scrollTrigger: { trigger: q("[data-index-row]")[0], start: "top 86%", once: true } });
      gsap.timeline({ scrollTrigger: { trigger: one("#cd-close"), start: "top 86%", once: true } })
        .from(q("[data-close-line]"), { yPercent: 110, duration: 1.3, stagger: 0.12 })
        .from(q("[data-close-rise]"), { x: -30, opacity: 0, duration: 1 }, 0.4);

      return () => cleanups.forEach((f) => f());
    });

    return () => mm.revert();
  }, { dependencies: [ready] });

  return null;
}
