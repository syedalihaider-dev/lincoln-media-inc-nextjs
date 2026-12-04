"use client";
import { useEffect, useState } from "react";
import { SITE } from "@/data/site";
import { CHAT_ENABLED, CHAT_UNAVAILABLE_EVENT } from "@/lib/chat";
import styles from "./Chat.module.css";

/**
 * The site's one chat launcher (bottom right). It is a plain [data-chat="toggle"] button, so the single
 * delegated listener in Common/Chat/ZendeskChat opens / closes the real Zendesk window through
 * src/lib/chat.js — Zendesk's own launcher is kept hidden, so there is never a second one.
 *
 * (Replaces the former "Let's talk" contact panel.) No simulated chat: if Zendesk refuses to show its
 * window, a short notice says live chat is unavailable and gives the phone number and email instead.
 */
export default function Chat() {
  const [down, setDown] = useState(false);

  useEffect(() => {
    const onUnavailable = (e) => { e.preventDefault(); setDown(true); };
    window.addEventListener(CHAT_UNAVAILABLE_EVENT, onUnavailable);
    return () => window.removeEventListener(CHAT_UNAVAILABLE_EVENT, onUnavailable);
  }, []);

  useEffect(() => {
    if (!down) return;
    const onKey = (e) => { if (e.key === "Escape") setDown(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [down]);

  if (!CHAT_ENABLED) return null;
  return (
    <div className={styles.chat}>
      {down && (
        <div className={styles.note} role="status">
          <button type="button" className={styles.x} onClick={() => setDown(false)} aria-label="Dismiss"><i /></button>
          <p><b>Live chat is unavailable right now.</b> Reach us directly:</p>
          <p className={styles.lines}>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
      )}
      <button type="button" className={styles.launcher} data-chat="toggle" aria-label="Open live chat" title="Live chat" onClick={() => setDown(false)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v10H9.5L5 19.5V15.5H4z" /></svg>
      </button>
    </div>
  );
}
