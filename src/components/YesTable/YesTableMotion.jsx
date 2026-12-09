"use client";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useSiteMotion } from "@/lib/motion";

// The guest cards are dealt only where the CSS lays them out as one row (same query as the stylesheet)
const QUERIES = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
  pin: "(min-width: 1025px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)",
};

/**
 * /nextapp/yestable's only client code. Quiet, served motion: the welcome's questions are read in line
 * by line, the guest's four cards are dealt from one stack across the table, each course of the host's
 * menu is unveiled in an arch while its dotted leader draws, photographs settle in their windows. One
 * matchMedia context, reverted on unmount; transform, opacity and clip-path only. The hero's entrance
 * and the running menu are CSS.
 */
export default function YesTableMotion() {
  const { ready } = useSiteMotion();

  useGSAP(() => {
    const root = document.querySelector("[data-yt]");
    if (!ready || !root) return;
    const q = gsap.utils.selector(root);
    const one = (sel) => root.querySelector(sel);
    const mm = gsap.matchMedia();
    const ARCH_FROM = "inset(55% 12% 0% 12% round 999px 999px 0px 0px)";
    const ARCH_TO = "inset(0% 0% 0% 0% round 999px 999px 0px 0px)";

    mm.add(QUERIES, (ctx) => {
      const { motion, desktop, pin } = ctx.conditions;
      if (!motion) return;

      /* ---------- A · Hero: the photograph settles in its window; the phone and card drift ---------- */
      if (desktop) {
        const leave = { trigger: one("[data-hero]"), start: "top top", end: "bottom top", scrub: true };
        gsap.to(one("[data-hero-arch] [data-arch-inner]"), { yPercent: 12, ease: "none", scrollTrigger: leave });
        gsap.to(one("[data-hero-phone]"), { y: -120, ease: "none", scrollTrigger: leave });
        gsap.to(one("[data-place-card]"), { y: -50, rotate: -10, ease: "none", scrollTrigger: leave });
        gsap.to(one("[data-hero-copy]"), { y: -50, ease: "none", scrollTrigger: leave });
      }

      /* ---------- B · Welcome: the questions are read in, line by line ---------- */
      const lines = q("[data-q] > span");
      gsap.fromTo(lines, { yPercent: 105 }, { yPercent: 0, ease: "power2.out", stagger: 0.3, scrollTrigger: { trigger: lines[0].parentElement, start: "top 85%", end: "top 35%", scrub: 0.8 } });
      gsap.from(q("[data-door]"), { y: 40, opacity: 0, duration: 1.2, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: q("[data-door]")[0], start: "top 85%", once: true } });
      gsap.from(one("[data-door-phone]"), { y: 80, opacity: 0, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: one("[data-door-phone]"), start: "top 90%", once: true } });

      /* ---------- C · Guest: four cards dealt from one stack ---------- */
      const cards = q("[data-deal-card]");
      const notes = q("[data-deal-note]");
      if (pin && cards.length) {
        const deal = one("[data-deal]");
        const toCentre = (el) => deal.clientWidth / 2 - (el.offsetLeft + el.offsetWidth / 2);
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: { trigger: one("[data-guest]"), start: "top top", end: "+=170%", pin: true, scrub: 0.7, invalidateOnRefresh: true },
        });
        tl.fromTo(cards, { x: (i, el) => toCentre(el), y: (i) => i * -6, rotate: (i) => (i - 1.5) * 4 }, { x: 0, y: 0, rotate: 0, duration: 1, stagger: 0.25 }, 0)
          .fromTo(notes, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.25 }, 0.7)
          .from(q("[data-chip]"), { opacity: 0, y: 14, duration: 0.3, stagger: 0.04 }, 1.2);
      } else {
        gsap.from(cards, { y: 50, opacity: 0, duration: 1.1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: one("[data-deal]"), start: "top 85%", once: true } });
      }

      /* ---------- D · Host: each course unveiled in an arch, its leader drawn ---------- */
      q("[data-course]").forEach((course) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: course, start: "top 80%", once: true } });
        tl.fromTo(course.querySelector("[data-course-shot]"), { clipPath: ARCH_FROM, y: 40 }, { clipPath: ARCH_TO, y: 0, duration: 1.4, ease: "power3.out" })
          .fromTo(course.querySelector("[data-leader]"), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "power2.out" }, 0.2)
          .from(course.querySelectorAll("h3, p, span:not([data-leader])"), { opacity: 0, y: 14, duration: 0.9, stagger: 0.08, ease: "power2.out" }, 0.25);
      });

      /* ---------- E · At the table ---------- */
      gsap.fromTo(one("[data-table-arch]"), { clipPath: ARCH_FROM }, { clipPath: ARCH_TO, ease: "none", scrollTrigger: { trigger: one("[data-table-arch]"), start: "top 95%", end: "top 45%", scrub: 0.6 } });
      gsap.from(q("[data-tile]"), { y: 40, opacity: 0, duration: 1.1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: q("[data-tile]")[0], start: "top 88%", once: true } });

      /* ---------- Close: the table opens in its window, the line is set word by word ---------- */
      gsap.fromTo(one("[data-close-arch]"), { clipPath: ARCH_FROM }, { clipPath: ARCH_TO, ease: "none", scrollTrigger: { trigger: one("[data-close]"), start: "top 85%", end: "top 25%", scrub: 0.6 } });
      const title = one("[data-close-title]");
      SplitText.create(title, {
        type: "words", autoSplit: true,
        onSplit: (self) => gsap.from(self.words, { opacity: 0, y: 18, duration: 1, stagger: 0.07, ease: "power2.out", scrollTrigger: { trigger: title, start: "top 86%", once: true } }),
      });
      gsap.from(q("[data-close-rise]"), { y: 24, opacity: 0, duration: 1, scrollTrigger: { trigger: title, start: "top 82%", once: true } });
    });

    return () => mm.revert();
  }, { dependencies: [ready] });

  return null;
}
