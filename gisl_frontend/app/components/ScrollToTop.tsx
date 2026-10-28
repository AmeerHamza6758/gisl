"use client";

import { useSyncExternalStore } from "react";

/** Show the button once the visitor is roughly one screen down */
const SHOW_AFTER_PX = 400;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const isPastThreshold = () => window.scrollY > SHOW_AFTER_PX;
const hiddenOnServer = () => false;

/**
 * Floating "back to top" arrow, bottom-right on every page.
 * Smoothness comes from `html { scroll-behavior: smooth }` in globals.css,
 * which already turns itself off for prefers-reduced-motion.
 */
export default function ScrollToTop() {
  const visible = useSyncExternalStore(subscribe, isPastThreshold, hiddenOnServer);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Scroll to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-50 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[var(--color-button-primary-bg)] text-[var(--color-button-primary-text)] shadow-[0px_8px_24px_rgba(11,31,68,0.25)] transition-all duration-300 hover:bg-[var(--amber-500)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-button-primary-bg)]/40 cursor-pointer ${
        visible ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-3"
      }`}
    >
      <svg
        width={20}
        height={20}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
