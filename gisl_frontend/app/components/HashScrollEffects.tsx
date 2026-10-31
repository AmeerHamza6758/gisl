"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const ARRIVED_CLASS = "section-arrived";
const FIND_TIMEOUT_MS = 4000;
const SCROLL_SETTLE_MS = 900;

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

function normalizePathname(path: string): string {
  return path.replace(/\/$/, "") || "/";
}

function waitForElement(id: string, pathname = window.location.pathname): Promise<HTMLElement | null> {
  return new Promise((resolve) => {
    const started = performance.now();
    const check = () => {
      const currentNorm = normalizePathname(window.location.pathname);
      const targetNorm = normalizePathname(pathname);
      if (currentNorm !== targetNorm) return resolve(null);

      const element = document.getElementById(id);
      if (element) return resolve(element);
      if (performance.now() - started > FIND_TIMEOUT_MS) return resolve(null);
      requestAnimationFrame(check);
    };
    check();
  });
}

function scrollToHashElement(id: string, pathname: string) {
  void waitForElement(id, pathname).then((element) => {
    if (!element) return;
    element.scrollIntoView({ block: "start", behavior: "smooth" });
    highlightWhenArrived(element);
  });
}

export default function HashScrollEffects() {
  const pathname = usePathname();
  const lastScrolledRef = useRef<string>("");

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.slice(1);
      if (!hash) return;
      const key = `${normalizePathname(window.location.pathname)}#${hash}`;
      scrollToHashElement(decodeURIComponent(hash), window.location.pathname);
      lastScrolledRef.current = key;
    };

    handleHash();

    window.addEventListener("hashchange", handleHash);
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href*='#']");
      if (!anchor || anchor.target === "_blank") return;

      const currentUrl = new URL(window.location.href);
      let targetUrl: URL;
      try {
        targetUrl = new URL(anchor.href, currentUrl.href);
      } catch {
        return;
      }

      if (targetUrl.origin !== currentUrl.origin) return;

      const id = decodeURIComponent(targetUrl.hash.slice(1));
      if (!id) return;

      const normCurrent = normalizePathname(currentUrl.pathname);
      const normTarget = normalizePathname(targetUrl.pathname);

      if (normCurrent === normTarget) {
        event.preventDefault();
        event.stopPropagation();
        void waitForElement(id, currentUrl.pathname).then((element) => {
          if (!element) return;
          element.scrollIntoView({ block: "start", behavior: "smooth" });
          window.history.pushState(null, "", `#${id}`);
          highlightWhenArrived(element);
        });
      }
    };

    document.addEventListener("click", onClick, { capture: true });

    return () => {
      window.removeEventListener("hashchange", handleHash);
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, [pathname]);

  return null;
}
