import type Lenis from "lenis";
import { figmaEaseInOut } from "./easing";

let lenis: Lenis | null = null;
let navigating = false;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};
export const getLenis = () => lenis;

export const isNavigating = () => navigating;

export function scrollToTarget(target: HTMLElement | number, onDone?: () => void) {
  // respect scroll-margin-top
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

  // wait until the scroll lock is released
  if (lenis.isStopped) {
    requestAnimationFrame(() => scrollToTarget(target, onDone));
    return;
  }

  navigating = true;
  const distance = Math.abs(y - window.scrollY) / window.innerHeight;
  lenis.scrollTo(y, {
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
