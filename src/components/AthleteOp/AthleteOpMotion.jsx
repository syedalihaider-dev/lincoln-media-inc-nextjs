"use client";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useSiteMotion } from "@/lib/motion";

// The build is a deck only where the CSS stacks it (same query as the stylesheet)
const QUERIES = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
  pin: "(min-width: 1025px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)",
};

/**
 * /nextapp/athleteop's only client code. Hard, fast motion: the setup's cards are thrown off a deck as
 * the build progresses, the session's satellites converge on the workout, the macros count up, the
 * PRs post like a scoreboard. One matchMedia context, reverted on unmount; transform, opacity and
 * an SVG ring's dash only (and the four macro numbers' text, once). The hero's entrance and the
 * reticle's turning are CSS.
 */
export default function AthleteOpMotion() {
  const { ready } = useSiteMotion();

  useGSAP(() => {
    const root = document.querySelector("[data-ao]");
    if (!ready || !root) return;
    const q = gsap.utils.selector(root);
    const one = (sel) => root.querySelector(sel);
    const mm = gsap.matchMedia();

    mm.add(QUERIES, (ctx) => {
      const { motion, desktop, pin } = ctx.conditions;
      if (!motion) return;

      /* ---------- A · Hero: the phone climbs out, the icon recedes into its target ---------- */
      if (desktop) {
        const leave = { trigger: one("[data-hero]"), start: "top top", end: "bottom top", scrub: true };
        gsap.to(one("[data-hero-phone]"), { y: -140, rotate: 4, ease: "none", scrollTrigger: leave });
        gsap.to(one("[data-hero-icon]"), { scale: 0.7, opacity: 0.4, ease: "none", scrollTrigger: leave });
        gsap.to(one("[data-hero-copy]"), { y: -60, ease: "none", scrollTrigger: leave });
      }

      /* ---------- B · The build: each answer is thrown off the deck ---------- */
      const cards = q("[data-card]");
      const answers = q("[data-answer]");
      const segs = q("[data-seg]");
      if (pin && cards.length) {
        const N = cards.length;
        const GAP = 22;
        cards.forEach((c, n) => gsap.set(c, { y: n * GAP, scale: 1 - n * 0.05 }));
        let shown = -1;
        const show = (n) => {
          if (n === shown) return;
          shown = n;
          answers.forEach((el, i) => el.toggleAttribute("data-on", i === n));
        };
        show(0);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: one("[data-build]"), start: "top top", end: "+=300%", pin: true, scrub: 0.5,
            onUpdate: (self) => show(Math.min(N - 1, Math.floor(self.progress * N))),
          },
        });
        segs.forEach((sg, i) => tl.fromTo(sg, { scaleX: 0 }, { scaleX: 1, duration: 1 }, i));
        for (let i = 0; i < N - 1; i++) {
          tl.to(cards[i], { xPercent: -150, yPercent: -8, rotate: -16, opacity: 0, duration: 0.7, ease: "power2.in" }, i + 0.3);
          for (let j = i + 1; j < N; j++) {
            const k = j - i - 1;
            tl.to(cards[j], { y: k * GAP, scale: 1 - k * 0.05, duration: 0.5, ease: "power2.out" }, i + 0.6);
          }
        }
      } else {
        gsap.from(cards, { y: 60, opacity: 0, duration: 0.9, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: one("[data-deck]"), start: "top 85%", once: true } });
        segs.forEach((sg) => gsap.set(sg, { scaleX: 1 }));
      }

      /* ---------- C · Workout: the session's tools converge on it ---------- */
      const sats = q("[data-sat]");
      if (desktop) {
        sats.forEach((el, n) => {
          const dir = n % 2 ? 1 : -1;
          gsap.fromTo(el, { x: dir * 220, y: n < 2 ? -60 : 60, rotate: dir * 14, opacity: 0 }, {
            x: 0, y: 0, rotate: 0, opacity: 1, ease: "power3.out",
            scrollTrigger: { trigger: one("[data-arena-center]"), start: "top 95%", end: "center 55%", scrub: 0.6 },
          });
        });
        gsap.fromTo(one("[data-timer]"), { xPercent: 8 }, { xPercent: -14, ease: "none", scrollTrigger: { trigger: one("[data-workout]"), start: "top bottom", end: "bottom top", scrub: true } });
      } else {
        gsap.from(sats, { y: 40, opacity: 0, duration: 0.8, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: sats[0], start: "top 90%", once: true } });
      }
      gsap.from(one("[data-arena-center]"), { scale: 0.9, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: one("[data-arena-center]"), start: "top 88%", once: true } });

      /* ---------- D · Fuel: the day's macros count up; the phones climb at their own pace ---------- */
      q("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const o = { v: 0 };
        gsap.to(o, {
          v: end, duration: 1.6, ease: "power2.out",
          onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString("en-US"); },
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      gsap.from(q("[data-window]"), { x: -30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: q("[data-window]")[0], start: "top 90%", once: true } });
      if (desktop) {
        q("[data-fuel-phone]").forEach((el, n) => {
          gsap.fromTo(el, { y: 90 + n * 70 }, { y: -40 - n * 30, ease: "none", scrollTrigger: { trigger: one("[data-fuel]"), start: "top bottom", end: "bottom top", scrub: true } });
        });
      }

      /* ---------- E · Record: the PRs post, the ring closes ---------- */
      gsap.from(q("[data-pr]"), { yPercent: 60, opacity: 0, duration: 0.9, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: q("[data-pr]")[0], start: "top 88%", once: true } });
      gsap.from(one("[data-ring]"), { strokeDashoffset: 100, duration: 1.8, ease: "power3.out", scrollTrigger: { trigger: one("[data-ring]"), start: "top 90%", once: true } });
      gsap.from(q("[data-record-phone]"), { y: 80, opacity: 0, duration: 1, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: q("[data-record-phone]")[0], start: "top 90%", once: true } });

      /* ---------- F · Season: the tiles come in hard ---------- */
      gsap.from(q("[data-tile]"), { y: 50, opacity: 0, duration: 0.9, stagger: 0.09, ease: "expo.out", scrollTrigger: { trigger: q("[data-tile]")[0], start: "top 88%", once: true } });

      /* ---------- Close: the target locks on, the line rises word by word ---------- */
      gsap.fromTo(one("[data-close-mark]"), { scale: 1.5, opacity: 0.2 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: one("[data-close]"), start: "top 90%", end: "top 30%", scrub: 0.6 } });
      const title = one("[data-close-title]");
      SplitText.create(title, {
        type: "words", mask: "words", autoSplit: true,
        onSplit: (self) => gsap.from(self.words, { yPercent: 110, duration: 1, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: title, start: "top 86%", once: true } }),
      });
      gsap.from(q("[data-close-rise]"), { y: 24, opacity: 0, duration: 1, scrollTrigger: { trigger: title, start: "top 82%", once: true } });
    });

    return () => mm.revert();
  }, { dependencies: [ready] });

  return null;
}
