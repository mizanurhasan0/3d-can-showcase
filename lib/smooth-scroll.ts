import type Lenis from "lenis";
import { figmaEaseInOut } from "./easing";

/*
 * One Lenis instance for the whole page, shared without React context
 * so any component (navbar, cart, snap) can scroll the page.
 */
let lenis: Lenis | null = null;
let navigating = false;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};
export const getLenis = () => lenis;

/** True while a link-triggered scroll is running (the soft snap waits for it). */
export const isNavigating = () => navigating;

/**
 * Smoothly scroll to an element or y position.
 * Falls back to native scrolling when Lenis is off (reduced motion).
 */
export function scrollToTarget(target: HTMLElement | number, onDone?: () => void) {
  // Like native anchor scrolling, honour the target's `scroll-margin-top`
  const y =
    typeof target === "number"
      ? target
      : target.getBoundingClientRect().top +
        window.scrollY -
        parseFloat(getComputedStyle(target).scrollMarginTop);

  if (!lenis) {
    window.scrollTo({ top: y });
    onDone?.();
    return;
  }

  // A menu/drawer that is closing may still hold the scroll lock:
  // wait a frame for it to let go.
  if (lenis.isStopped) {
    requestAnimationFrame(() => scrollToTarget(target, onDone));
    return;
  }

  navigating = true;
  const distance = Math.abs(y - window.scrollY) / window.innerHeight;
  lenis.scrollTo(y, {
    // One screen ≈ the Figma transition (~1.2 s); longer trips a bit longer
    duration: Math.min(2, 1 + distance * 0.2),
    easing: figmaEaseInOut,
    lock: true,
    force: true,
    onComplete: () => {
      navigating = false;
      onDone?.();
    },
  });
}
