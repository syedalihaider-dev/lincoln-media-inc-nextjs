"use client";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useSiteMotion } from "@/lib/motion";

// The steps are pinned only where the CSS lays them out as one stage (same query as the stylesheet)
const QUERIES = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
  pin: "(min-width: 1025px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)",
};

/**
 * /nextapp/tts's only client code. One matchMedia context; the steps stage is the only pin. Transform,
 * opacity and clip-path only; the pinned stage switches its step by toggling attributes, and only when
 * the step changes (nothing per frame touches CSS variables or React state). The hero's entrance and
 * the LED signs' scrolling are CSS.
 */
export default function TtsMotion() {
  const { ready } = useSiteMotion();

  useGSAP(() => {
    const root = document.querySelector("[data-tts]");
    if (!ready || !root) return;
    const q = gsap.utils.selector(root);
    const one = (sel) => root.querySelector(sel);
    const mm = gsap.matchMedia();

    mm.add(QUERIES, (ctx) => {
      const { motion, desktop, pin } = ctx.conditions;
      if (!motion) return;

      /* ---------- A · Hero: leaving, the phone rises off the sign and the copy lifts ---------- */
      const hero = one("[data-hero]");
      if (desktop) {
        const leave = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
        gsap.to(one("[data-hero-device]"), { y: -120, ease: "none", scrollTrigger: leave });
        gsap.to(one("[data-hero-copy]"), { y: -60, ease: "none", scrollTrigger: leave });
      }

      /* ---------- B · Three steps: pinned, the stage follows the scroll ---------- */
      const steps = one("[data-steps]");
      const shots = q("[data-stage-shot]");
      const words = q("[data-board]");
      const items = q("[data-step]");
      if (pin && shots.length) {
        // each screen holds an equal share of the pin; a screen's step lights its word and its text
        const stepOf = shots.map((el) => {
          const k = Number(el.dataset.stageShot);
          let acc = 0;
          return items.findIndex((it) => (acc += it.querySelectorAll("figure").length) > k);
        });
        let shown = -1;
        const show = (n) => {
          if (n === shown) return;
          shown = n;
          shots.forEach((el, i) => el.toggleAttribute("data-on", i === n));
          const st = stepOf[n];
          words.forEach((el, i) => el.toggleAttribute("data-on", i === st));
          items.forEach((el, i) => el.toggleAttribute("data-on", i === st));
        };
        show(0);
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: steps, start: "top top", end: "+=220%", pin: true, scrub: 0.6,
            onUpdate: (self) => show(Math.min(shots.length - 1, Math.floor(self.progress * shots.length))),
          },
        }).fromTo(one("[data-meter]"), { scaleX: 0.02 }, { scaleX: 1, duration: 1 });
      } else {
        gsap.from(items, { y: 50, opacity: 0, duration: 1, stagger: 0.12, scrollTrigger: { trigger: items[0], start: "top 85%", once: true } });
      }

      /* ---------- C · The surface: each panel slides out of the stack, its note drawn to it ---------- */
      q("[data-part]").forEach((part, n) => {
        const dir = n % 2 ? 1 : -1;
        gsap.timeline({ scrollTrigger: { trigger: part, start: "top 86%", once: true } })
          .fromTo(part.querySelector("[data-part-shot]"), { x: desktop ? -dir * 80 : 0, y: 30, rotate: dir * 2.5, opacity: 0 }, { x: 0, y: 0, rotate: 0, opacity: 1, duration: 1.2, ease: "expo.out" })
          .from(part.querySelector("[data-part-note]"), { x: desktop ? dir * 30 : 0, opacity: 0, duration: 0.9, ease: "expo.out" }, 0.25);
      });

      /* ---------- D · App to hardware: the product shot opens from a sign-shaped slot ---------- */
      const product = one("[data-product]");
      gsap.fromTo(product, { clipPath: "inset(30% 18% 30% 18% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 24px)", ease: "none", scrollTrigger: { trigger: product, start: "top 90%", end: "top 30%", scrub: 0.6 } });
      gsap.from(q("[data-chip]"), { y: 16, opacity: 0, duration: 0.7, stagger: 0.06, scrollTrigger: { trigger: q("[data-chip]")[0], start: "top 92%", once: true } });

      /* ---------- Close: the title rises word by word ---------- */
      const title = one("[data-close-title]");
      SplitText.create(title, {
        type: "words", mask: "words", autoSplit: true,
        onSplit: (self) => gsap.from(self.words, { yPercent: 110, duration: 1.1, stagger: 0.06, scrollTrigger: { trigger: title, start: "top 85%", once: true } }),
      });
      gsap.from(q("[data-close-rise]"), { y: 24, opacity: 0, duration: 1, scrollTrigger: { trigger: title, start: "top 80%", once: true } });
    });

    return () => mm.revert();
  }, { dependencies: [ready] });

  return null;
}
