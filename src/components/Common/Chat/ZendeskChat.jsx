"use client";
import { useEffect, useState } from "react";
import Script from "next/script";
import {
  CHAT_ENABLED, CHAT_SRC, CHAT_LOAD_EVENT, chatRequested, requestChat, markChatReady, markChatFailed, openChat, toggleChat,
} from "@/lib/chat";

// Interactions that count as "the visitor is here": the widget (~700 kB of script) loads on the first
// one rather than during page load, so it never competes with first paint or hydration. A chat button
// pressed before then loads it straight away (lib/chat requestChat).
const TRIGGERS = ["pointerdown", "keydown", "touchstart", "wheel", "scroll"];

// Zendesk's own launcher sits just above the site's "Let's talk" button instead of on top of it, and
// wears the brand's ink and cyan. Read by the snippet when it boots, so it is set before the script loads.
const SETTINGS = {
  webWidget: {
    offset: { horizontal: "0px", vertical: "70px", mobile: { horizontal: "0px", vertical: "66px" } },
    color: { theme: "#03050b", launcher: "#36e4d0", launcherText: "#03050b" },
  },
};

/**
 * Zendesk live chat for the whole site. Mounted once, in the root layout, so it survives client-side
 * navigation: the snippet (id "ze-snippet", the id Zendesk expects) is added by next/script a single
 * time and never re-injected. Also makes every [data-chat] element on any page a chat button — that is
 * how server components and the legacy HTML pages open the chat without becoming client components.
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

    // One delegated listener for every chat button on the site
    const onClick = (e) => {
      const el = e.target.closest?.("[data-chat]");
      if (!el || e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      el.setAttribute("aria-busy", "true");
      (el.dataset.chat === "toggle" ? toggleChat() : openChat()).finally(() => el.removeAttribute("aria-busy"));
    };
    document.addEventListener("click", onClick);

    return () => {
      window.removeEventListener(CHAT_LOAD_EVENT, start);
      TRIGGERS.forEach((t) => window.removeEventListener(t, onFirst, opts));
      document.removeEventListener("click", onClick);
    };
  }, []);

  if (!CHAT_ENABLED || !load) return null;
  return <Script id="ze-snippet" src={CHAT_SRC} strategy="afterInteractive" onReady={markChatReady} onError={markChatFailed} />;
}
