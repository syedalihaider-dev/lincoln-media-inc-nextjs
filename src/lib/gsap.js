"use client";
// One place to register GSAP plugins for the client bundle
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: "expo.out" });

  // SplitText's default accessibility (aria: "auto") puts the text in an aria-label on the element it
  // splits. That is only valid on elements that can carry a name — headings, or anything with a role —
  // not on the <span>/<p>/<em> lines most of our titles split, where screen readers may ignore it.
  // There, split without ARIA: the word and letter spans stay inline text and read as written.
  if (!SplitText.create.__lm) {
    const create = SplitText.create.bind(SplitText);
    SplitText.create = (target, vars = {}) => {
      if (vars.aria) return create(target, vars);
      const named = gsap.utils.toArray(target).every((el) => /^H[1-6]$/.test(el.tagName) || el.hasAttribute("role"));
      return create(target, named ? vars : { ...vars, aria: "none" });
    };
    SplitText.create.__lm = true;
  }
}

// Desktop + motion allowed: the only context where pinning and horizontal scroll run
export const DESKTOP_MOTION = "(min-width: 901px) and (prefers-reduced-motion: no-preference)";
export const ANY_MOTION = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, SplitText, useGSAP };
