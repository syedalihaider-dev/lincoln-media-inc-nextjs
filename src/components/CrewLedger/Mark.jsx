/*
 * The CrewLedger logo, redrawn from the supplied artwork (public/images/nextapp/crew-ledger.png). The
 * mark is an "E" whose middle stroke ends in a check, a ledger tick. The wordmark is live text: "Crew" in
 * charcoal (white on dark grounds) and "Ledger" in the brand blue. Colours come from the artwork:
 * blue #0067C6, charcoal #3A3D42.
 * (Rebuilt from a ~400 px bitmap because no vector logo was supplied. Swap in the official SVG if one arrives.)
 */

// The "E" frame and its check stroke. Fills and strokes take currentColor, so CSS sets the colour.
export function LedgerMark({ className, title }) {
  return (
    <svg className={className} viewBox="0 0 124 96" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title} focusable="false">
      <path d="M16 0H124V22H32V74H124V96H16A16 16 0 0 1 0 80V16A16 16 0 0 1 16 0Z" fill="currentColor" />
      <path data-tick d="M32 48H84L95 59L122 32" fill="none" stroke="currentColor" strokeWidth="17" strokeLinejoin="miter" strokeMiterlimit="10" pathLength="1" />
    </svg>
  );
}

// The full lockup: mark + wordmark. tone "dark" = on a dark ground ("Crew" turns white).
export function CrewLedgerLogo({ className = "", tone = "light", styles }) {
  return (
    <span className={`${styles.logo} ${tone === "dark" ? styles.logoDark : ""} ${className}`} role="img" aria-label="CrewLedger">
      <LedgerMark className={styles.logoMark} />
      <span className={styles.logoWord} aria-hidden="true"><span className={styles.logoCrew}>Crew</span><span className={styles.logoLedger}>Ledger</span></span>
    </span>
  );
}
