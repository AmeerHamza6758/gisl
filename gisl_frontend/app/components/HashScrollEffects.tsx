"use client";

import { useEffect } from "react";

const ARRIVED_CLASS = "section-arrived";
/** Give up waiting for a target that never renders (e.g. a mistyped #id) */
const FIND_TIMEOUT_MS = 4000;
/** Fallback for browsers without the `scrollend` event */
const SCROLL_SETTLE_MS = 900;

/** Briefly highlights the element once the smooth scroll towards it has finished */
function highlightWhenArrived(target: HTMLElement) {
  let done = false;
  const highlight = () => {
    if (done) return;
    done = true;
    window.removeEventListener("scrollend", highlight);
    target.classList.remove(ARRIVED_CLASS);
    void target.offsetWidth; // restart the animation if the class was already there
    target.classList.add(ARRIVED_CLASS);
    target.addEventListener("animationend", () => target.classList.remove(ARRIVED_CLASS), {
      once: true,
    });
  };
  window.addEventListener("scrollend", highlight, { once: true });
  window.setTimeout(highlight, SCROLL_SETTLE_MS);
}

/**
 * Waits until we're on `pathname` and `#id` exists (after a cross-page navigation
 * the new page — and streamed sections — appear a moment later).
 */
function waitForElement(id: string, pathname = window.location.pathname): Promise<HTMLElement | null> {
  return new Promise((resolve) => {
    const started = performance.now();
    const check = () => {
      const element =
        window.location.pathname === pathname ? document.getElementById(id) : null;
      if (element) return resolve(element);
      if (performance.now() - started > FIND_TIMEOUT_MS) return resolve(null);
      requestAnimationFrame(check);
    };
    check();
  });
}

/**
 * Makes "#section" links feel intentional across the whole site:
 *  - same page: scrolls smoothly (CSS `scroll-behavior`) and highlights the section
 *  - other page: after Next.js navigates and scrolls, the section is highlighted
 * Rendered once in the root layout; it renders nothing itself.
 */
export default function HashScrollEffects() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href*='#']");
      if (!anchor || anchor.target === "_blank") return;

      const url = new URL(anchor.href, window.location.href);
      const id = decodeURIComponent(url.hash.slice(1));
      if (!id || url.origin !== window.location.origin) return;

      void waitForElement(id, url.pathname).then((element) => {
        if (!element) return;
        // Same-page clicks: Next.js may not scroll when only the hash changes
        if (url.pathname === window.location.pathname) {
          element.scrollIntoView({ block: "start" });
        }
        highlightWhenArrived(element);
      });
    };

    // Landing directly on /page#section (shared link, reload)
    const initialId = decodeURIComponent(window.location.hash.slice(1));
    if (initialId) {
      void waitForElement(initialId).then((element) => element && highlightWhenArrived(element));
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
