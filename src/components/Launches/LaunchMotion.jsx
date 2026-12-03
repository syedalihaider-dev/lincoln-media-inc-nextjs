"use client";
import { gsap, SplitText, useGSAP, ANY_MOTION, DESKTOP_MOTION } from "@/lib/gsap";
import { useSiteMotion } from "@/lib/motion";

/**
 * The launch page's only client code: every animation for the server-rendered template in LaunchPage,
 * found by data attributes inside [data-launch]. One matchMedia context → one revert() on unmount (the
 * SplitText included), so no trigger outlives the page and none is created twice.
 * Transform, opacity and clip-path only.
 */
export default function LaunchMotion() {
  const { ready } = useSiteMotion();

  useGSAP(() => {
    const root = document.querySelector("[data-launch]");
    if (!ready || !root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    mm.add(ANY_MOTION, () => {
      // Hero: the name sets letter by letter, the copy rises, the product wipes up onto its plinth
      const split = SplitText.create(q("[data-split]")[0], { type: "words,chars", mask: "chars" });
      const hero = gsap.timeline({ delay: 0.15 });
      hero.from(split.chars, { yPercent: 115, duration: 1.2, stagger: 0.035, ease: "expo.out" })
        .from(q("[data-rise]"), { y: 26, opacity: 0, duration: 1, stagger: 0.08 }, 0.1)
        .fromTo(q("[data-plinth]"), { clipPath: "inset(100% 0% 0% 0% round 16px)" }, { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1.5, ease: "expo.inOut" }, 0.2)
        .from(q("[data-plinth] img"), { scale: 1.2, duration: 2, ease: "expo.out" }, 0.5)
        .from(q("[data-fact]"), { y: 20, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.9);

      // About: paragraphs and module cards arrive in batches as they enter
      gsap.from(q("[data-para]"), { y: 30, opacity: 0, duration: 1.1, stagger: 0.12, scrollTrigger: { trigger: q("[data-para]")[0], start: "top 82%", once: true } });
      q("[data-module]").forEach((el) => gsap.from(el, { y: 46, opacity: 0, duration: 1, scrollTrigger: { trigger: el, start: "top 88%", once: true } }));

      // Up close: the full visual opens like a shutter (the whole image is always inside the frame); reasons slide in
      gsap.fromTo(q("[data-frame] > span"), { clipPath: "inset(10% 8% 10% 8% round 18px)" }, { clipPath: "inset(0% 0% 0% 0% round 18px)", ease: "none", scrollTrigger: { trigger: q("[data-frame]")[0], start: "top 90%", end: "top 35%", scrub: 0.6 } });
      gsap.from(q("[data-reason]"), { x: -30, opacity: 0, duration: 1, stagger: 0.09, scrollTrigger: { trigger: q("[data-reason]")[0], start: "top 85%", once: true } });

      // Next: the feature card rises into place
      gsap.from(q("[data-next]"), { y: 50, opacity: 0, duration: 1.2, scrollTrigger: { trigger: q("[data-next]")[0], start: "top 85%", once: true } });
    });

    // Desktop: the giant name drifts against the scroll and the product settles back as the hero leaves
    mm.add(DESKTOP_MOTION, () => {
      const hero = q("[data-ghost]")[0].parentElement;
      gsap.to(q("[data-ghost]"), { xPercent: -18, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 } });
      gsap.fromTo(q("[data-stage]"), { rotateX: 0, y: 0 }, { rotateX: 9, y: -40, scale: 0.95, ease: "none", scrollTrigger: { trigger: hero, start: "center 45%", end: "bottom top", scrub: 0.6 } });
    });

    return () => mm.revert();
  }, { dependencies: [ready] });

  return null;
}
