"use client";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { useSiteMotion } from "@/lib/motion";

// The sticky capability phone runs only where the CSS lays capabilities out in two columns
const QUERIES = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
};

/**
 * /nextapp/crew-ledger's only client code. One matchMedia context, triggers in document order, no pins;
 * revert() removes every tween, trigger and split. Transform, opacity, clip-path and stroke offsets
 * only. Nothing per-frame touches React state or CSS variables. (The hero's entrance is CSS, so it runs
 * before hydration.)
 */
export default function CrewLedgerMotion() {
  const { ready } = useSiteMotion();

  useGSAP(() => {
    const root = document.querySelector("[data-crew]");
    if (!ready || !root) return;
    const q = gsap.utils.selector(root);
    const one = (sel) => root.querySelector(sel);
    const mm = gsap.matchMedia();

    mm.add(QUERIES, (ctx) => {
      const { motion, desktop } = ctx.conditions;
      if (!motion) return;

      /* ---------- A · Hero: leaving, the phones part at their own depths and the copy lifts ---------- */
      const hero = one("[data-hero]");
      if (desktop) {
        const leave = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
        [[-60, -4], [-140, 0], [-30, 5]].forEach(([y, r], n) => {
          const el = one(`[data-hero-phone="${n}"]`);
          if (el) gsap.to(el, { y, rotate: r, ease: "none", scrollTrigger: leave });
        });
        gsap.to(one("[data-hero-copy]"), { y: -70, ease: "none", scrollTrigger: leave });
      }

      /* ---------- B · The statement lights word by word; each outcome is ruled in and ticked ---------- */
      const statement = one("[data-statement]");
      SplitText.create(statement, {
        type: "words", autoSplit: true,
        onSplit: (self) => gsap.fromTo(self.words, { opacity: 0.18 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: statement, start: "top 80%", end: "bottom 45%", scrub: true } }),
      });
      q("[data-ledger-row]").forEach((row, n) => {
        gsap.timeline({ scrollTrigger: { trigger: row, start: "top 88%", once: true }, delay: n * 0.08 })
          .fromTo(row, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.inOut", clearProps: "clipPath" })
          .fromTo(row.querySelector("[data-draw]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: "power2.out" }, 0.8);
      });

      /* ---------- C · The roles rise column by column ---------- */
      const roles = q("[data-role]");
      gsap.from(roles, { y: 70, opacity: 0, duration: 1.2, stagger: 0.12, scrollTrigger: { trigger: roles[0], start: "top 85%", once: true } });

      /* ---------- D · Capabilities: the entry being read sets the phone's screen ---------- */
      const caps = q("[data-cap]");
      if (desktop) {
        const phones = q("[data-cap-phone]");
        const count = one("[data-cap-count]");
        const on = (n) => {
          phones.forEach((p, i) => p.toggleAttribute("data-on", i === n));
          caps.forEach((c, i) => c.toggleAttribute("data-on", i === n));
          if (count) count.textContent = String(n + 1).padStart(2, "0");
        };
        on(0);
        caps.forEach((cap, n) => {
          // a capability is "being read" while it crosses the middle of the screen
          ScrollTrigger.create({ trigger: cap, start: "top 55%", end: "bottom 55%", onEnter: () => on(n), onEnterBack: () => on(n) });
          // while its entry is read, a long screen scrolls inside the phone
          const shot = phones[n]?.querySelector("[data-phone-shot]");
          const run = parseFloat(phones[n]?.style.getPropertyValue("--travel")) || 0;
          if (shot && run > 0) gsap.fromTo(shot, { yPercent: 0 }, { yPercent: -run, ease: "none", scrollTrigger: { trigger: cap, start: "top 60%", end: "bottom 40%", scrub: 0.6 } });
        });
      } else {
        caps.forEach((cap) => gsap.from(cap, { y: 50, opacity: 0, duration: 1, scrollTrigger: { trigger: cap, start: "top 88%", once: true } }));
      }

      /* ---------- E · The wall: each role's column drifts at its own speed ---------- */
      const wall = one("[data-wall]");
      const drift = desktop ? [[60, -260], [-160, 80], [120, -200], [-80, 140]] : [[30, -90], [-70, 40], [30, -90], [-70, 40]];
      q("[data-wall-col]").forEach((col, n) => {
        const [a, b] = drift[n % drift.length];
        gsap.fromTo(col, { y: a }, { y: b, ease: "none", scrollTrigger: { trigger: wall, start: "top bottom", end: "bottom top", scrub: true } });
      });

      /* ---------- F · Close: the turbines settle, the title rises word by word ---------- */
      const close = one("[data-close]");
      gsap.fromTo(one("[data-close-photo]"), { scale: 1.16, yPercent: -6 }, { scale: 1, yPercent: 0, ease: "none", scrollTrigger: { trigger: close, start: "top bottom", end: "bottom bottom", scrub: true } });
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

