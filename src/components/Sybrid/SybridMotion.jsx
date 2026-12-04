"use client";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { useSiteMotion } from "@/lib/motion";

const QUERIES = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
};

/**
 * The /sybrid page's only client code: one camera move per scene, found by data attributes inside
 * [data-sybrid]. Everything is created inside ONE matchMedia context, in document order (so the story's
 * pin spacing is in place before any trigger below it is measured), and that context's revert() on
 * unmount or breakpoint change removes every tween, ScrollTrigger and SplitText it made.
 * Transform, opacity and clip-path only; nothing per-frame touches React state or CSS variables.
 */
export default function SybridMotion() {
  const { ready } = useSiteMotion();

  useGSAP(() => {
    const root = document.querySelector("[data-sybrid]");
    if (!ready || !root) return;
    const q = gsap.utils.selector(root);
    const one = (sel) => root.querySelector(sel);
    const mm = gsap.matchMedia();

    mm.add(QUERIES, (ctx) => {
      const { motion, desktop } = ctx.conditions;
      if (!motion) return;

      /* ---------- 01 · Title sequence ---------- */
      // the name sets letter by letter as the CSS shutter parts (the shutter runs ~0.25–1.75 s after load)
      const hero = one("[data-hero]");
      const title = SplitText.create(one("[data-hero-title]"), { type: "chars", mask: "chars" });
      const wait = Math.max(0.1, 0.9 - performance.now() / 1000);
      gsap.timeline({ delay: wait })
        .from(title.chars, { yPercent: 112, duration: 1.5, stagger: 0.065, ease: "expo.out" })
        .from(q("[data-hero-rise]"), { y: 26, opacity: 0, duration: 1.1, stagger: 0.09 }, 0.3)
        .from(q("[data-hero-reel]"), { y: 14, opacity: 0, duration: 0.9, stagger: 0.07 }, 0.7);
      // leaving: the camera pushes into the racks while the titles lift away
      gsap.to(one("[data-hero-media]"), { yPercent: 16, scale: 1.1, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(one("[data-hero-copy]"), { y: -110, opacity: 0, ease: "none", scrollTrigger: { trigger: hero, start: "30% top", end: "bottom top", scrub: true } });

      /* ---------- 02 · The story ---------- */
      // Karachi rises into its frame (and settles from a slow zoom as the spread passes); the title sets
      // line by line from behind its mask, the lead follows, the four moments draw in one rule at a time
      const story = one("[data-story]");
      gsap.fromTo(one("[data-plate-frame]"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: story, start: "top 70%", once: true } });
      gsap.fromTo(one("[data-plate-img]"), { scale: 1.28 }, { scale: 1, ease: "none", scrollTrigger: { trigger: story, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.timeline({ scrollTrigger: { trigger: story, start: "top 62%", once: true } })
        .from(q("[data-story-line]"), { yPercent: 110, duration: 1.3, stagger: 0.14 })
        .from(one("[data-story-lead]"), { y: 24, opacity: 0, duration: 1.1 }, 0.45)
        .fromTo(q("[data-moment]"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, stagger: 0.12, ease: "expo.inOut" }, 0.7);

      /* ---------- 03 · What Sybrid does ---------- */
      // One photograph holds beside four groups of work. As each group reaches the middle of the screen it
      // is lit, its name is set into the photograph's corner, and (desktop) the camera re-frames the same
      // scene — a different crop and depth per group, the last one the whole frame.
      gsap.from(q("[data-pillars] li"), { x: 40, opacity: 0, duration: 1, stagger: 0.08, scrollTrigger: { trigger: one("[data-pillars]"), start: "top 88%", once: true } });
      const groups = q("[data-group]");
      const labels = q("[data-cap-label]");
      const photo = one("[data-cap-frame] picture");
      const POSES = [
        { scale: 1.32, xPercent: 9, yPercent: 4 },
        { scale: 1.16, xPercent: -6, yPercent: -2 },
        { scale: 1.24, xPercent: 4, yPercent: -5 },
        { scale: 1, xPercent: 0, yPercent: 0 },
      ];
      groups[0].parentElement.setAttribute("data-dim", "");
      if (desktop) gsap.set(photo, POSES[0]);
      gsap.fromTo(one("[data-cap-frame]"), { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", scrollTrigger: { trigger: groups[0].parentElement.parentElement, start: "top 75%", once: true } });
      groups.forEach((el, n) => ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (st) => {
          el.toggleAttribute("data-on", st.isActive);
          labels[n]?.toggleAttribute("data-on", st.isActive);
          if (st.isActive && desktop) gsap.to(photo, { ...POSES[n], duration: 1.8, ease: "expo.inOut", overwrite: true });
        },
      }));

      /* ---------- 04 · Global presence & vision ---------- */
      const globe = one("[data-global]");
      gsap.fromTo(one("[data-global-media]"), { yPercent: -10, scale: 1.1 }, { yPercent: 8, scale: 1, ease: "none", scrollTrigger: { trigger: globe, start: "top bottom", end: "bottom top", scrub: true } });
      // mission and vision set line by line (re-split on resize; the returned tween is rebuilt with it)
      q("[data-lines]").forEach((el) => SplitText.create(el, {
        type: "lines", mask: "lines", autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 1.4, stagger: 0.12, scrollTrigger: { trigger: el, start: "top 85%", once: true } }),
      }));
      gsap.from(q("[data-value]"), { y: 20, opacity: 0, duration: 1, stagger: 0.1, scrollTrigger: { trigger: q("[data-value]")[0], start: "top 90%", once: true } });
      // the offices flip in like a departures board
      gsap.from(q("[data-row]"), { rotateX: -90, opacity: 0, duration: 1.1, stagger: 0.09, ease: "expo.out", scrollTrigger: { trigger: one("[data-board]"), start: "top 84%", once: true } });

      /* ---------- shared: headings and leads that simply arrive ---------- */
      q("[data-reveal]").forEach((el) => gsap.from(el, { y: 36, opacity: 0, duration: 1.2, scrollTrigger: { trigger: el, start: "top 88%", once: true } }));

      /* ---------- 05 · Close ---------- */
      const close = one("[data-close]");
      gsap.timeline({ scrollTrigger: { trigger: close, start: "top 75%", end: "bottom bottom", scrub: 0.8 } })
        .fromTo(one("[data-close-media]"), { clipPath: "inset(18% 14% 18% 14% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" }, 0)
        .fromTo(q("[data-close-media] img"), { scale: 1.35 }, { scale: 1, ease: "none" }, 0);
      gsap.timeline({ scrollTrigger: { trigger: close, start: desktop ? "top -25%" : "top -10%", once: true } })
        .from(q("[data-close-line]"), { yPercent: 110, duration: 1.4, stagger: 0.12 })
        .from(q("[data-close-rise]"), { y: 26, opacity: 0, duration: 1.1, stagger: 0.1 }, 0.35);

      return () => {
        groups[0].parentElement.removeAttribute("data-dim");
        gsap.set(photo, { clearProps: "transform" });
        root.querySelectorAll("[data-on]").forEach((el) => el.removeAttribute("data-on"));
      };
    });

    return () => mm.revert();
  }, { dependencies: [ready] });

  return null;
}
