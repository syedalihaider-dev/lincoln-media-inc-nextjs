// ───────────────────────────────────────────────────────────────────────────────────────────────
// Live chat — the one place on the site that talks to Zendesk.
//
// The key (src/config/site.js → siteConfig.chat) serves Zendesk's *Classic Web Widget* with the Chat
// embed (zopimId), so the supported API is zE("webWidget", …) / zE("webWidget:on", …) / zE("webWidget:get", …).
// $zopim also exists once that widget has booted, but only as Zendesk's compatibility shim — it is never
// called here, so nothing can throw "$zopim is undefined".
//
// Who uses it:
//  · Common/Chat/ZendeskChat (root layout) loads the snippet once with next/script and calls
//    markChatReady() / markChatFailed(); it also turns every [data-chat] element on any page — React,
//    server-rendered or legacy HTML — into a chat button (data-chat="open" | "toggle").
//  · Common/Chat/ChatButton renders those buttons; Common/Chat/Chat ("Let's talk") calls openChat().
//
// Calls made before the widget is ready wait for it (the request also triggers the load), so a click
// never needs the script to be there already.
// ───────────────────────────────────────────────────────────────────────────────────────────────
import { siteConfig } from "@/config/site";

const { provider, key } = siteConfig.chat || {};
export const CHAT_ENABLED = provider === "zendesk" && Boolean(key);
export const CHAT_SRC = `https://static.zdassets.com/ekr/snippet.js?key=${encodeURIComponent(key || "")}`;

/** ZendeskChat listens for this to start loading the snippet */
export const CHAT_LOAD_EVENT = "lm:chat-load";
/**
 * Dispatched (cancelable) when a requested chat window couldn't be shown: the script was blocked or
 * timed out, or Zendesk took its window away again by itself (its account offline or not accepting
 * this domain). The "Let's talk" panel handles it by offering the other channels.
 */
export const CHAT_UNAVAILABLE_EVENT = "lm:chat-unavailable";

const READY_TIMEOUT = 15000; // how long a click waits for the snippet
const WATCH_FOR = 25000; // how long after opening we check that Zendesk kept its window up

let requested = false;
let settle;
const readiness = new Promise((resolve) => { settle = resolve; });
let wired = false;
let restoreHidden = false; // Zendesk was keeping its launcher hidden before we opened the window
let closedAt = 0;
let watchTimer = 0;

export const chatRequested = () => requested;

/** Ask ZendeskChat to load the snippet now (first chat click, or the visitor's first interaction). */
export function requestChat() {
  if (!CHAT_ENABLED || typeof window === "undefined") return;
  if (requested) return;
  requested = true;
  window.dispatchEvent(new Event(CHAT_LOAD_EVENT));
}

/** ZendeskChat: the snippet has loaded (window.zE is defined; it queues calls until the widget boots). */
export function markChatReady() {
  if (typeof window.zE !== "function") return markChatFailed();
  wire(window.zE);
  settle(true);
}

/** ZendeskChat: the snippet couldn't load (blocked, offline…). */
export function markChatFailed() {
  settle(false);
}

const zEGet = (what) => {
  try { return window.zE("webWidget:get", what); } catch { return undefined; }
};

// Listeners installed once, the moment the API exists
function wire(zE) {
  if (wired) return;
  wired = true;
  try {
    zE("webWidget:on", "close", () => {
      closedAt = Date.now();
      // Put Zendesk back how it was: if it was hiding its launcher, hide it again
      if (restoreHidden) { restoreHidden = false; zE("webWidget", "hide"); }
    });
    // Unread messages (the legacy behaviour, supported by this widget as chat:unreadMessages): when an
    // agent writes while the window is closed, show it.
    zE("webWidget:on", "chat:unreadMessages", (count) => {
      if (count > 0) openChat({ quiet: true });
    });
  } catch {}
}

async function api() {
  if (!CHAT_ENABLED || typeof window === "undefined") return null;
  requestChat();
  const ok = await Promise.race([readiness, new Promise((r) => setTimeout(() => r(false), READY_TIMEOUT))]);
  return ok && typeof window.zE === "function" ? window.zE : null;
}

// Development only: why the window didn't show (visitors only ever see the fallback panel)
const DIAGNOSE = {
  script: "the snippet did not load (blocked by the network, an extension or a CSP) or timed out",
  api: "the snippet loaded but its zE API threw on open",
  hidden: "Zendesk accepted the open request and then hid its own window. For this Classic Web Widget + Chat key that is the chat server refusing the visitor — its websocket (widget-mediator.zopim.com) answers registration_error cause \"banned\" (403) for a banned visitor/IP, or the Chat account is disabled. Fix in Zendesk Admin / Chat dashboard, not here.",
};
function unavailable(reason = "script") {
  if (process.env.NODE_ENV !== "production") console.info(`[chat] live chat unavailable: ${DIAGNOSE[reason]}`);
  const e = new CustomEvent(CHAT_UNAVAILABLE_EVENT, { cancelable: true });
  window.dispatchEvent(e);
  if (!e.defaultPrevented) console.warn("[chat] Zendesk live chat is unavailable right now.");
}

// After an open request: if Zendesk drops its window by itself (no close from the visitor), say so.
function watch(openedAt) {
  clearInterval(watchTimer);
  watchTimer = setInterval(() => {
    if (closedAt > openedAt || Date.now() - openedAt > WATCH_FOR) return clearInterval(watchTimer);
    if (zEGet("display") === "hidden") { clearInterval(watchTimer); restoreHidden = false; unavailable("hidden"); }
  }, 1000);
}

const isOpen = () => {
  const d = zEGet("display");
  return Boolean(d) && d !== "hidden" && d !== "launcher";
};

/**
 * Opens the Zendesk chat window. Resolves true when the request reached the widget, false when the
 * widget couldn't load (the unavailable event has then been dispatched).
 */
export async function openChat({ quiet = false } = {}) {
  const zE = await api();
  if (!zE) { if (!quiet) unavailable(); return false; }
  if (isOpen()) return true;
  const d = zEGet("display");
  restoreHidden = !d || d === "hidden";
  try {
    zE("webWidget", "show");
    zE("webWidget", "open");
  } catch { if (!quiet) unavailable("api"); return false; }
  if (!quiet) watch(Date.now());
  return true;
}

const AUTO_KEY = "lm-chat-auto-opened";

// Resolves once the visitor is on the site itself: on the homepage the guided intro keeps
// <body class="locked"> until they enter (public/app.js unlockSite); every other page is entered at once.
export function siteEntered() {
  return new Promise((resolve) => {
    const body = document.body;
    if (!body.classList.contains("locked")) return resolve();
    const mo = new MutationObserver(() => { if (!body.classList.contains("locked")) { mo.disconnect(); resolve(); } });
    mo.observe(body, { attributes: true, attributeFilter: ["class"] });
  });
}

/**
 * Opens the chat window by itself once per browsing session: on the visitor's first entry, after the
 * widget is ready and (on the homepage) after the intro. Later pages of the same session don't reopen
 * it, so a window the visitor closed stays closed. Quiet: if Zendesk can't show its window, nothing else
 * pops up in its place.
 */
export async function autoOpenChat() {
  if (!CHAT_ENABLED || typeof window === "undefined") return;
  try { if (sessionStorage.getItem(AUTO_KEY)) return; } catch { return; } // no storage: never auto-open repeatedly
  await siteEntered();
  // Wait for the widget without hurrying it: ZendeskChat loads it at idle time or on first interaction
  if (!(await readiness) || typeof window.zE !== "function") return;
  try {
    if (sessionStorage.getItem(AUTO_KEY)) return;
    sessionStorage.setItem(AUTO_KEY, String(Date.now()));
  } catch { return; }
  if (closedAt) return; // closed by the visitor while it was loading
  openChat({ quiet: true });
}

/** Opens the chat window, or closes it when it is already open. */
export async function toggleChat() {
  const zE = await api();
  if (!zE) { unavailable(); return false; }
  if (isOpen()) {
    try { zE("webWidget", "close"); } catch {}
    return true;
  }
  return openChat();
}
