import Image from "next/image";
import { STUDIO } from "@/data/case-studies";
import c from "./common.module.css";

/** Heading text split into characters for scroll reveals; screen readers get the plain text once. */
export function Chars({ text, attr = "data-char", className = "" }) {
  return (
    <>
      <span className={c.sr}>{text}</span>
      <span aria-hidden="true" className={`${c.chars} ${className}`}>
        {text.split(" ").map((word, w) => (
          <span key={w} className={c.word}>
            {[...word].map((ch, i) => <span key={i} className={c.ch}><span {...{ [attr]: "" }}>{ch}</span></span>)}
          </span>
        ))}
      </span>
    </>
  );
}

/** Words, each in its own mask, for word-level reveals */
export function Words({ text, attr = "data-word" }) {
  return (
    <>
      <span className={c.sr}>{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((w, i) => <span key={i} className={c.wmask}><span {...{ [attr]: "" }}>{w}</span></span>)}
      </span>
    </>
  );
}

/** For titles that size to their longest word on narrow screens (CSS --word) */
export const wordFit = (name) => ({ "--word": Math.max(...name.split(" ").map((w) => w.length)) });

/** Kind · studio line above a project name */
export const Kicker = ({ room, className = "", ...rest }) => (
  <p className={`${c.kicker} ${className}`} {...rest}>{room.kind}<i aria-hidden="true">·</i>{STUDIO}</p>
);

/** The project's facts — the museum wall label. Only what the project's own screens show. */
export function Facts({ room, className = "", item }) {
  const rows = [["Project", room.name], ["Type", room.kind], ["Studio", STUDIO], ["Inside", room.features]];
  return (
    <dl className={`${c.facts} ${className}`}>
      {rows.map(([k, v]) => (
        <div key={k} className={k === "Inside" ? c.wide : undefined} {...(item ? { [item]: "" } : {})}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}


/**
 * A detail lens: a crop of a project's own screenshot (cover at `pos`, then `zoom` about `origin`).
 * Rooms place and move the figure; on a mouse it lifts and sharpens its edge when pointed at.
 */
export function Lens({ image, lens, className = "", sizes = "24vw", ...rest }) {
  return (
    <figure className={`${c.lens} ${className}`} style={{ aspectRatio: lens.a }} {...rest}>
      <span className={c.lensIn} style={{ "--zoom": lens.zoom, "--origin": lens.origin }}>
        <Image src={image} alt={lens.alt} fill sizes={sizes} style={{ objectPosition: lens.pos }} />
      </span>
    </figure>
  );
}
