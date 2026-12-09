import { PLATE_WORK, LAUNCHES } from "@/data/work";
import { SERVICES } from "@/data/services";

// The hero corridor's imagery, in hanging order (nearest first): Canvas Digital's projects and Sybrid's
// launches alternating, then the studio's disciplines. No three.js here.

// The Canvas plates hang on the headline's side, so the two dark screens come first
const DARK_FIRST = ["voxbook-ai", "branding-and-media"];
const rank = (slug) => (DARK_FIRST.includes(slug) ? DARK_FIRST.indexOf(slug) : DARK_FIRST.length);

export function platePool() {
  const pool = [];
  // Canvas plates take the even places (the headline's side, where dark screens keep it legible);
  // Sybrid's launches (white-ground images) the odd places, on the orb's side
  const canvas = [...PLATE_WORK].sort((x, y) => rank(x.slug) - rank(y.slug));
  const n = Math.max(canvas.length, LAUNCHES.length);
  for (let i = 0; i < n; i++) {
    if (canvas[i]) pool.push(canvas[i].image);
    if (LAUNCHES[i]) pool.push(LAUNCHES[i].image);
  }
  SERVICES.forEach((s) => pool.push(s.image));
  return pool;
}

// Plates hung on desktop (phones hang fewer). The last desktop plate is not a picture: it is the About
// chapter itself, hung in the corridor and brought to the centre at the end of the hero (HeroScene
// AboutPlate + Hero.jsx), so its picture is never shown
export const PLATE_COUNT = 16;
export const PLATE_COUNT_COMPACT = 8;
export const ABOUT_INDEX = PLATE_COUNT - 1;
