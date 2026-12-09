"use client";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useSiteMotion } from "@/lib/motion";

// The process track is pinned only where the CSS lays it out in one row (same query as the stylesheet)
const QUERIES = {
  motion: "(prefers-reduced-motion: no-preference)",
  pin: "(min-width: 1025px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
};

/**
 * /nextapp's only client code. ONE matchMedia context, triggers created in document order (the process
 * pin is the only pin); revert() removes every tween, trigger and split. Transform, opacity and
 * clip-path only — nothing per-frame touches React state or CSS variables.
 */
export default function NextAppMotion() {
  const { ready } = useSiteMotion();

  useGSAP(() => {
    const root = document.querySelector("[data-nextapp]");
    if (!ready || !root) return;
    const q = gsap.utils.selector(root);
    const one = (sel) => root.querySelector(sel);
    const mm = gsap.matchMedia();

    mm.add(QUERIES, (ctx) => {
      const { motion, pin, desktop } = ctx.conditions;
      if (!motion) return;

      /* ---------- 01 · Launch: leaving, the slabs travel at their own speeds (depth), the copy lifts ---------- */
      const hero = one("[data-hero]");
      if (desktop) {
        q("[data-slab]").forEach((el) => {
          const k = parseFloat(el.dataset.slab);
          gsap.to(el, { yPercent: -14 * k, xPercent: 6 * k, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
        });
        gsap.to(one("[data-hero-copy]"), { y: -80, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      }

      /* ---------- 02 · The sentence lights word by word as it is read ---------- */
      const statement = one("[data-statement]");
      SplitText.create(statement, {
        type: "words", autoSplit: true,
        onSplit: (self) => gsap.fromTo(self.words, { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: statement, start: "top 78%", end: "bottom 42%", scrub: true } }),
      });
      // each principle: its chevron shoots in, the words follow from behind it
      q("[data-principle]").forEach((li, n) => {
        gsap.timeline({ scrollTrigger: { trigger: li, start: "top 90%", once: true }, delay: n * 0.08 })
          .from(li.querySelector("svg"), { x: -60, opacity: 0, duration: 0.9, ease: "expo.out" })
          .fromTo(li.querySelector("span"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "expo.inOut" }, 0.1);
      });

      /* ---------- 03 · The bands shoot in from the left, each to its own length ---------- */
      q("[data-band]").forEach((band) => {
        gsap.timeline({ scrollTrigger: { trigger: band, start: "top 88%", once: true } })
          .fromTo(band, { xPercent: -104 }, { xPercent: 0, duration: 1.3, ease: "expo.out" })
          .from(band.querySelectorAll("li"), { opacity: 0, x: 24, duration: 0.6, stagger: 0.04 }, 0.45);
      });

      /* ---------- Selected work: a red chevron sweeps each frame open; the name types into its label box ---------- */
      q("[data-work-item]").forEach((item) => {
        const frame = item.querySelector("[data-work-frame]");
        gsap.timeline({ scrollTrigger: { trigger: item, start: "top 80%", once: true } })
          // the leading edge is a chevron pointing forward (five points throughout, so it tweens cleanly)
          .fromTo(frame, { clipPath: "polygon(0% 0%, -14% 0%, 0% 50%, -14% 100%, 0% 100%)" }, { clipPath: "polygon(0% 0%, 100% 0%, 114% 50%, 100% 100%, 0% 100%)", duration: 1.5, ease: "expo.inOut", clearProps: "clipPath" }) // cleared after, so the frame's shadow shows
          .fromTo(frame.querySelector("img"), { scale: 1.14 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0.25)
          .fromTo(item.querySelector("[data-work-fill]"), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "expo.inOut" }, 0.35)
          .fromTo(item.querySelector("[data-work-name]"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.out" }, 0.8)
          .from(item.querySelectorAll("[data-work-copy] > p, [data-work-copy] li, [data-work-more]"), { y: 18, opacity: 0, duration: 0.8, stagger: 0.05 }, 0.6);
      });

      /* ---------- 04 · How it works: the track runs sideways; a chevron leads the rail ---------- */
      if (pin) {
        const process = one("[data-process]");
        const track = one("[data-track]");
        const viewport = one("[data-viewport]");
        const rail = one("[data-rail-fill]").parentElement;
        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: process, start: "top top", end: () => `+=${distance() + window.innerHeight * 0.35}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
        })
          .to(track, { x: () => -distance(), duration: 1 }, 0)
          .fromTo(one("[data-rail-fill]"), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
          .fromTo(one("[data-rail-head]"), { x: 0 }, { x: () => rail.offsetWidth, duration: 1 }, 0);
      } else {
        gsap.from(q("[data-track] > li"), { clipPath: "inset(0% 100% 0% 0%)", duration: 1.1, stagger: 0.08, ease: "expo.inOut", scrollTrigger: { trigger: one("[data-track]"), start: "top 85%", once: true } });
      }

      /* ---------- 05 · The close: the title sets word by word; the chain of companies runs in ---------- */
      const title = one("[data-close-title]");
      SplitText.create(title, {
        type: "words", mask: "words", autoSplit: true,
        onSplit: (self) => gsap.from(self.words, { yPercent: 110, duration: 1.1, stagger: 0.05, scrollTrigger: { trigger: title, start: "top 85%", once: true } }),
      });
      gsap.from(q("[data-close-rise]"), { y: 20, opacity: 0, duration: 1, scrollTrigger: { trigger: title, start: "top 80%", once: true } });
      gsap.from(q("[data-link]"), { xPercent: -30, opacity: 0, duration: 1.1, stagger: 0.12, scrollTrigger: { trigger: q("[data-link]")[0], start: "top 92%", once: true } });
    });

    return () => mm.revert();
  }, { dependencies: [ready] });

  return null;
}
