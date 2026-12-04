"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";
import { scrollToTarget, setLenis } from "@/lib/smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

/* lenis + gsap ticker. also handles #anchor links */
export function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // don't refresh when mobile address bar hides
    ScrollTrigger.config({ ignoreMobileResize: true });

    let lenis: Lenis | null = null;
    const raf = (time: number) => lenis?.raf(time * 1000);

    if (!reduceMotion) {
      lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, autoRaf: false });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      history.replaceState(null, "", `#${id}`);
      scrollToTarget(target);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
