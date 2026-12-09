"use client";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useSiteMotion } from "@/lib/motion";

// The loop rides sideways only where the CSS lays it out as one track (same query as the stylesheet)
const QUERIES = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
  pin: "(min-width: 1025px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)",
};

/**
 * /nextapp/love-on-life's only client code. Its motion is soft and social, unlike TTS's switched
 * stage: the quote lights word by word as it is read, the two sides are drawn together, the loop's
 * screens ride sideways past you, and the photos drift at their own pace. One matchMedia context,
 * reverted on unmount; transform, opacity and clip-path only. The hero's fan and the rays are CSS.
 */
export default function LoveOnLifeMotion() {
  const { ready } = useSiteMotion();

  useGSAP(() => {
    const root = document.querySelector("[data-lol]");
    if (!ready || !root) return;
    const q = gsap.utils.selector(root);
    const one = (sel) => root.querySelector(sel);
    const mm = gsap.matchMedia();

    mm.add(QUERIES, (ctx) => {
      const { motion, desktop, pin } = ctx.conditions;
      if (!motion) return;

      /* ---------- A · Hero: leaving, the cards spread apart and the phone rises ---------- */
      const hero = one("[data-hero]");
      if (desktop) {
        const leave = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
        gsap.to(one("[data-hero-phone]"), { y: -110, ease: "none", scrollTrigger: leave });
        [-70, -30, -95].forEach((y, n) => gsap.to(one(`[data-fan-card="${n}"]`), { y, ease: "none", scrollTrigger: leave }));
        gsap.to(one("[data-hero-copy]"), { y: -50, ease: "none", scrollTrigger: leave });
      }

      /* ---------- B · The quote lights up word by word as it is read ---------- */
      const quote = one("[data-quote]");
      SplitText.create(quote, {
        type: "words", autoSplit: true,
        onSplit: (self) => gsap.fromTo(self.words, { opacity: 0.16 }, {
          opacity: 1, ease: "none", stagger: 0.1,
          scrollTrigger: { trigger: quote, start: "top 82%", end: "bottom 50%", scrub: 0.5 },
        }),
      });

      /* ---------- C · Two sides: drawn together, their phones rising ---------- */
      const sides = q("[data-side]");
      if (desktop) {
        sides.forEach((el, n) => {
          const dir = n ? 1 : -1;
          const span = { trigger: el, start: "top 95%", end: "top 40%", scrub: 0.6 };
          gsap.fromTo(el, { x: dir * 90, rotate: dir * 2.5 }, { x: 0, rotate: 0, ease: "none", scrollTrigger: span });
          el.querySelectorAll("[data-side-phone]").forEach((ph, k) => {
            gsap.fromTo(ph, { y: 120 + k * 70 }, { y: 0, ease: "none", scrollTrigger: { ...span, end: "top 25%" } });
          });
        });
      } else {
        sides.forEach((el) => gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
      }

      /* ---------- D · The loop: its screens ride sideways while the section holds ---------- */
      const loop = one("[data-loop]");
      const track = one("[data-loop-track]");
      const viewport = one("[data-loop-viewport]");
      if (pin && track) {
        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        const end = () => `+=${distance()}`;
        const ride = gsap.to(track, {
          x: () => -distance(), ease: "none",
          scrollTrigger: { trigger: loop, start: "top top", end, pin: true, scrub: 0.6, invalidateOnRefresh: true },
        });
        gsap.fromTo(one("[data-loop-bar]"), { scaleX: 0.04 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: loop, start: "top top", end, scrub: 0.6, invalidateOnRefresh: true } });
        // each screen straightens and grows as it reaches the middle of the stage
        q("[data-loop-step]").forEach((step) => {
          gsap.fromTo(step.firstElementChild, { rotate: 5, scale: 0.9, y: 30 }, {
            rotate: 0, scale: 1, y: 0, ease: "power1.out",
            scrollTrigger: { trigger: step, containerAnimation: ride, start: "left 95%", end: "center 55%", scrub: true },
          });
        });
      } else {
        gsap.from(q("[data-loop-step]"), { y: 40, opacity: 0, duration: 0.9, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: track, start: "top 85%", once: true } });
      }

      /* ---------- E · Moments: each photo opens upward, the columns drift at their own pace ---------- */
      q("[data-tile-inner]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0% round 28px)" }, {
          clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.3, ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      if (desktop) {
        q("[data-tile]").forEach((el) => {
          const y = [-40, 50, -80][Number(el.dataset.tile)];
          gsap.fromTo(el, { y: -y / 2 }, { y, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
      }
      gsap.from(q("[data-cat]"), { y: 18, opacity: 0, scale: 0.9, duration: 0.7, stagger: 0.07, ease: "back.out(2)", scrollTrigger: { trigger: q("[data-cat]")[0], start: "top 92%", once: true } });

      /* ---------- Close: the hashtag rises letter by letter ---------- */
      const title = one("[data-close-title]");
      SplitText.create(title, {
        type: "chars", mask: "chars", autoSplit: true,
        onSplit: (self) => gsap.from(self.chars, { yPercent: 115, duration: 1, stagger: 0.025, ease: "expo.out", scrollTrigger: { trigger: title, start: "top 88%", once: true } }),
      });
      gsap.from(q("[data-close-rise]"), { y: 24, opacity: 0, duration: 1, scrollTrigger: { trigger: title, start: "top 85%", once: true } });
    });

    return () => mm.revert();
  }, { dependencies: [ready] });

  return null;
}
