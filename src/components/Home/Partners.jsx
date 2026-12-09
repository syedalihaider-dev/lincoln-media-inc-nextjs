"use client";
import { useState } from "react";
import Image from "next/image";
import { PARTNERS } from "@/data/home";
import SectionLabel from "@/components/Common/SectionLabel";
import RevealText from "@/components/Common/RevealText";
import { sfx } from "@/lib/motion";
import styles from "./Partners.module.css";

/**
 * Chapter X — Partners: the three companies of the ecosystem (Sybrid, Canvas Digital, NextApp). Three panels
 * share one row; the one you point at opens wide like a door while the others narrow to a sliver of their
 * name. Each panel is the way into that company's own page on this site.
 */
export default function Partners() {
  const [open, setOpen] = useState(1);

  return (
    <section id="about" className={styles.section} data-chapter="Partners" data-nav="home" aria-labelledby="partners-title">
      <header className={styles.head}>
        <SectionLabel index="08" tone="dark">Three companies. One ecosystem.</SectionLabel>
        <RevealText id="partners-title" className={styles.title}>
          Our <em>partners.</em>
        </RevealText>
      </header>

      <ul className={styles.row}>
        {PARTNERS.map((p, i) => (
          <li key={p.key} className={`${styles.panel} ${open === i ? styles.open : ""}`} onPointerEnter={() => { setOpen(i); sfx("tick"); }}>
            {/* every company opens its own page on this site, in place (src/data/companies.js) */}
            <a className={`${styles.inner} ${styles.internal}`} href={p.href} onFocus={() => setOpen(i)}>
              <Image src={p.image} alt={`${p.name} banner`} fill sizes="(max-width: 900px) 100vw, 60vw" placeholder="blur" className={styles.img} />
              <span className={styles.shade} aria-hidden="true" />
              <span className={styles.no}>0{i + 1}</span>
              <span className={styles.frame} aria-hidden="true" />
              <span className={styles.meta}>
                <b className={styles.name}>{p.name}</b>
                <small className={styles.role}>{p.role}</small>
                <span className={styles.explore} aria-hidden="true">{p.cta}<i><svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6" /></svg></i></span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
