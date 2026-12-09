"use client";
import { Fragment, useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, ANY_MOTION, DESKTOP_MOTION } from "@/lib/gsap";
import { useSiteMotion } from "@/lib/motion";
import { NEXTAPP_WORK, NEXTAPP_HOME } from "@/data/nextapp-work";
import SectionLabel from "@/components/Common/SectionLabel";
import Button from "@/components/Common/Button";
import styles from "./NextAppWork.module.css";

const pad = (n) => String(n).padStart(2, "0");
// A name's longest word in em at the display face's weight 800, uppercase (~0.86em a letter, plus slack):
// the CSS sizes each name so that word fits its column, so no word is ever broken or clipped
const nameEm = (name) => (Math.max(...name.split(" ").map((w) => w.length)) * 0.86 + 0.4).toFixed(2);

// The plane's shapes (also in the CSS, for reduced motion): the opening edge travels parallel to the
// plane's own diagonal; the red blade grows up along it from the floor
const SHAPES = {
  0: {
    open: ["polygon(109% 0%, 130% 0%, 130% 100%, 100% 100%)", "polygon(0% 0%, 130% 0%, 130% 100%, -9% 100%)"],
    blade: ["polygon(0% 100%, 1.6% 100%, 1.6% 100%, 0% 100%)", "polygon(9% 0%, 10.6% 0%, 1.6% 100%, 0% 100%)"],
  },
  1: {
    open: ["polygon(-30% 0%, -9% 0%, 0% 100%, -30% 100%)", "polygon(-30% 0%, 100% 0%, 109% 100%, -30% 100%)"],
    blade: ["polygon(100% 100%, 98.4% 100%, 98.4% 100%, 100% 100%)", "polygon(91% 0%, 89.4% 0%, 98.4% 100%, 100% 100%)"],
  },
};

// NextApp's forward chevron (the arrow of its logo mark), as a plain shape for indices and the runway
const Chevron = ({ className }) => (
  <svg className={className} viewBox="0 0 12 14" aria-hidden="true"><path d="M0 0h4.6L12 7l-7.4 7H0l7.4-7z" /></svg>
);

/**
 * Chapter IV, part two — NextApp's work. It follows Canvas Digital's film strip and hands over to the
 * Sybrid launches. NextApp's own world (as on /nextapp): light grey, graphite and signal red, the angled
 * planes of its brand artwork, its forward chevron, its line set in label boxes.
 *
 * The composition is a runway, not a grid: each project is a graphite plane cut on the diagonal that runs
 * in from alternate sides of the screen, its name set huge on the grey above it and its screen standing
 * up out of the plane. Nothing is pinned: everything happens as the page scrolls normally.
 *  - all motion: the logo wipes in, the label boxes fill and their words rise; each plane opens along its
 *    diagonal, a red blade runs its leading edge, the screen rises out of it and the name's words lift.
 *  - desktop: names drift against their planes and the screens rise at their own depth (parallax).
 *  - reduced motion: everything is simply there.
 */
export default function NextAppWork() {
  const ref = useRef(null);
  const { ready } = useSiteMotion();

  useGSAP(() => {
    if (!ready) return;
    const q = gsap.utils.selector(ref);
    const mm = gsap.matchMedia();

    mm.add(ANY_MOTION, () => {
      // The opening: the logo wipes in behind the chevron, then the line is set box by box
      gsap.timeline({ scrollTrigger: { trigger: q("[data-head]")[0], start: "top 75%", once: true } })
        .fromTo(q("[data-logo]"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" })
        .fromTo(q("[data-fill]"), { scaleX: 0 }, { scaleX: 1, duration: 0.9, stagger: 0.14, ease: "expo.inOut" }, 0.35)
        .fromTo(q("[data-word]"), { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: 0.9, stagger: 0.14 }, 0.75)
        .from(q("[data-head-copy]"), { y: 26, opacity: 0, duration: 1, stagger: 0.1 }, 0.9)
        .from(q("[data-index] li"), { x: -18, opacity: 0, duration: 0.8, stagger: 0.06 }, 1.05);

      // The red blade of the way in runs out across the diagonal as the section arrives
      gsap.fromTo(q("[data-plane]"), { xPercent: 60 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top 25%", scrub: 0.6 } });

      q("[data-row]").forEach((row) => {
        const enter = { trigger: row, start: "top 88%", end: "top 38%", scrub: 0.6 };
        const shape = SHAPES[row.dataset.flip];
        // the plane opens from the side it runs in from, its edge travelling along its own diagonal
        gsap.fromTo(row.querySelector("[data-slab]"), { clipPath: shape.open[0] }, { clipPath: shape.open[1], ease: "power2.inOut", scrollTrigger: enter });
        gsap.fromTo(row.querySelector("[data-blade]"), { clipPath: shape.blade[0] }, { clipPath: shape.blade[1], ease: "power2.out", scrollTrigger: { ...enter, start: "top 62%", end: "top 26%" } });
        // the screen rises out of the plane, settling from a slight zoom
        gsap.fromTo(row.querySelector("[data-frame]"), { y: 90, opacity: 0 }, { y: 0, opacity: 1, ease: "power3.out", scrollTrigger: { ...enter, start: "top 80%", end: "top 30%" } });
        gsap.fromTo(row.querySelector("[data-frame] img"), { scale: 1.14 }, { scale: 1, ease: "none", scrollTrigger: { ...enter, start: "top 80%", end: "top 20%" } });
        // the name's words lift into place once, the notes follow
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 78%", once: true } });
        tl.fromTo(row.querySelectorAll("[data-name-word]"), { yPercent: 105, y: 0 }, { yPercent: 0, y: 0, duration: 1.1, stagger: 0.08 })
          .from(row.querySelectorAll("[data-kick] > *"), { x: -14, opacity: 0, duration: 0.7, stagger: 0.06 }, 0.15);
        // notes only where a project has them (a brief, and a link to the project's own page)
        const notes = row.querySelectorAll("[data-notes] > *");
        // (white on the plane: they wait until the plane has opened under them)
        if (notes.length) gsap.from(notes, { y: 20, opacity: 0, duration: 0.9, stagger: 0.08, scrollTrigger: { trigger: row, start: "top 40%", once: true } });
      });
    });

    // Depth, on desktop only: names drift against their planes, screens rise a little faster than the page
    mm.add(DESKTOP_MOTION, () => {
      q("[data-row]").forEach((row) => {
        const pass = { trigger: row, start: "top bottom", end: "bottom top", scrub: true };
        const dir = row.dataset.flip === "1" ? -1 : 1;
        gsap.fromTo(row.querySelector("[data-name]"), { x: () => innerWidth * 0.035 * dir }, { x: () => -innerWidth * 0.035 * dir, ease: "none", scrollTrigger: { ...pass, invalidateOnRefresh: true } });
        gsap.fromTo(row.querySelector("[data-lift]"), { y: 40 }, { y: -40, ease: "none", scrollTrigger: pass });
      });
    });

    return () => mm.revert();
  }, { dependencies: [ready], scope: ref });

  const { logo, path, title, lead } = NEXTAPP_HOME;

  return (
    <section ref={ref} id="nextapp-work" className={styles.section} data-chapter="NextApp" data-nav="work" aria-labelledby="nextapp-work-title">
      {/* the brand artwork's planes: graphite from the top right with a fine light edge, a red blade under it */}
      <div className={styles.planes} aria-hidden="true">
        <span className={styles.planeInk} />
        <span className={styles.planeEdge} />
        <span className={styles.planeRed} data-plane />
      </div>

      <header className={styles.head} data-head>
        <div className={styles.headMain}>
          <SectionLabel index="07" tone="light" className={styles.label}>Selected work · NextApp</SectionLabel>
          <p className={styles.logo} data-logo>
            <Image src={logo.src} alt="NextApp" width={logo.width} height={logo.height} sizes="(max-width: 900px) 70vw, 420px" />
          </p>
          <h2 id="nextapp-work-title" className={styles.title}>
            {title.map((line, i) => (
              <span key={line} className={`${styles.box} ${i === title.length - 1 ? styles.boxRed : ""}`}>
                <span className={styles.boxFill} data-fill aria-hidden="true" />
                <span className={styles.boxText} data-word>{line}</span>
              </span>
            ))}
          </h2>
        </div>
        <div className={styles.headAside}>
          <p className={styles.lead} data-head-copy>{lead}</p>
          <nav aria-label="NextApp projects" className={styles.index}>
            <ol data-index>
              {NEXTAPP_WORK.map((p, i) => (
                <li key={p.slug}>
                  <a href={`#nx-${p.slug}`}><span>{pad(i + 1)}</span><Chevron className={styles.indexMark} /><b>{p.name}</b></a>
                </li>
              ))}
            </ol>
          </nav>
          <div className={styles.acts} data-head-copy>
            <Button href={path} icon="right">Explore NextApp</Button>
          </div>
        </div>
      </header>

      <ol className={styles.runway}>
        {NEXTAPP_WORK.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <li key={p.slug} id={`nx-${p.slug}`} className={`${styles.row} ${flip ? styles.flip : ""}`} data-row data-flip={flip ? "1" : "0"}>
              <article className={styles.project} aria-labelledby={`nx-${p.slug}-name`}>
                <div className={styles.nameWrap}>
                  <p className={styles.kick} data-kick>
                    <span className={styles.num}>{pad(i + 1)}</span>
                    <Chevron className={styles.kickMark} />
                    <span>NextApp</span>
                    {p.kind && <span>{p.kind}</span>}
                  </p>
                  <h3 id={`nx-${p.slug}-name`} className={styles.name} style={{ "--em": nameEm(p.name) }} data-name>
                    {p.name.split(" ").map((w, j) => (
                      <Fragment key={j}>{j > 0 && " "}<span className={styles.nameMask}><span className={styles.nameWord} data-name-word>{w}</span></span></Fragment>
                    ))}
                  </h3>
                </div>

                <div className={styles.slab} data-slab aria-hidden="true">
                  <span className={styles.blade} data-blade />
                </div>
                <div className={styles.lift} data-lift>
                  {/* the screen whole, at its own proportions: a frame on the plane, never cropped */}
                  <div className={styles.frame} data-frame>
                    <div className={styles.hover}>
                      {p.href ? (
                        // a project with its own page: the screen opens it too (the button in the notes is the keyboard way)
                        <a href={p.href} className={styles.shotLink} tabIndex={-1}>
                          <figure className={styles.shot} style={{ aspectRatio: `${p.image.width} / ${p.image.height}` }}>
                            <Image src={p.image} alt={p.alt} fill sizes="(max-width: 900px) 92vw, 52vw" placeholder="blur" />
                          </figure>
                        </a>
                      ) : (
                        <figure className={styles.shot} style={{ aspectRatio: `${p.image.width} / ${p.image.height}` }}>
                          <Image src={p.image} alt={p.alt} fill sizes="(max-width: 900px) 92vw, 52vw" placeholder="blur" />
                        </figure>
                      )}
                      <Chevron className={styles.tab} />
                    </div>
                  </div>
                </div>
                {(p.brief || p.href) && (
                  <div className={styles.notes} data-notes>
                    {p.brief && <p className={styles.brief}>{p.brief}</p>}
                    {p.href && (
                      <div className={styles.more}>
                        <Button href={p.href} icon="right" aria-label={`View case study: ${p.name}`}>View case study</Button>
                      </div>
                    )}
                  </div>
                )}
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
