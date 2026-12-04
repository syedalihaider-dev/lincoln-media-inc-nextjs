"use client";
import { useEffect, useState } from "react";
import Script from "next/script";
import {
  CHAT_ENABLED, CHAT_SRC, CHAT_LOAD_EVENT, chatRequested, requestChat, markChatReady, markChatFailed, openChat, toggleChat, autoOpenChat, siteEntered,
} from "@/lib/chat";

// The widget (~700 kB of script) never loads during page load, so it can't compete with first paint or
// hydration: it loads on the visitor's first interaction, or by itself AFTER_LOAD ms after the page has
// finished loading and the visitor is on the site (on the homepage, past the intro — the chat can't open
// before then), in idle time — whichever comes first. A chat button pressed before then
// loads it straight away (lib/chat requestChat). Once it is ready, lib/chat autoOpenChat opens the window
// once per browsing session.
const TRIGGERS = ["pointerdown", "keydown", "touchstart", "wheel", "scroll"];
const AFTER_LOAD = 1500;

const CHAT_TRIGGER = "[data-chat], .chat";

// The brand's ink and cyan for the Zendesk window. Zendesk's own launcher is never shown (lib/chat hides
// it as soon as the widget is ready): the site's single launcher is Common/Chat/Chat. Read by the snippet
// when it boots, so it is set before the script loads.
const SETTINGS = {
  webWidget: {
    color: { theme: "#03050b", launcher: "#36e4d0", launcherText: "#03050b" },
  },
};

/**
 * Zendesk live chat for the whole site. Mounted once, in the root layout, so it survives client-side
 * navigation: the snippet (id "ze-snippet", the id Zendesk expects) is added by next/script a single
 * time and never re-injected. Also makes every [data-chat] or .chat element on any page a chat button —
 * one delegated listener, so elements rendered later (server components, legacy HTML) work unwired.
 */
export default function ZendeskChat() {
  const [load, setLoad] = useState(false);

  useEffect(() => {
    if (!CHAT_ENABLED) return;
    window.zESettings = { ...SETTINGS, ...window.zESettings };
    // For scripts outside React (legacy pages, the intro): window.LMChat.open() / .toggle()
    window.LMChat = { open: () => openChat(), toggle: () => toggleChat() };

    const start = () => setLoad(true);
    const opts = { passive: true, capture: true };
    const onFirst = () => { TRIGGERS.forEach((t) => window.removeEventListener(t, onFirst, opts)); requestChat(); };
    window.addEventListener(CHAT_LOAD_EVENT, start);
    if (chatRequested()) start();
    else TRIGGERS.forEach((t) => window.addEventListener(t, onFirst, opts));

    // Without any interaction: load shortly after the page has loaded, in idle time
    let timer = 0, idle = 0, gone = false;
    const idleLoad = () => siteEntered().then(() => {
      if (gone) return;
      timer = setTimeout(() => {
        idle = window.requestIdleCallback ? requestIdleCallback(onFirst, { timeout: 2000 }) : setTimeout(onFirst, 0);
      }, AFTER_LOAD);
    });
    if (document.readyState === "complete") idleLoad();
    else window.addEventListener("load", idleLoad, { once: true });

    autoOpenChat();

    // One delegated listener for every chat button on the site: [data-chat] ("open" | "toggle") or .chat
    const onClick = (e) => {
      const el = e.target.closest?.(CHAT_TRIGGER);
      if (!el || e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      // only when the element would otherwise navigate or submit
      if (el.closest("a[href]") || (el.type === "submit" && el.form)) e.preventDefault();
      el.setAttribute("aria-busy", "true");
      (el.dataset.chat === "toggle" ? toggleChat() : openChat()).finally(() => el.removeAttribute("aria-busy"));
    };
    document.addEventListener("click", onClick);

    return () => {
      window.removeEventListener(CHAT_LOAD_EVENT, start);
      gone = true;
      window.removeEventListener("load", idleLoad);
      clearTimeout(timer);
      if (idle && window.cancelIdleCallback) cancelIdleCallback(idle);
      TRIGGERS.forEach((t) => window.removeEventListener(t, onFirst, opts));
      document.removeEventListener("click", onClick);
    };
  }, []);

  if (!CHAT_ENABLED || !load) return null;
  return <Script id="ze-snippet" src={CHAT_SRC} strategy="afterInteractive" onReady={markChatReady} onError={markChatFailed} />;
}
