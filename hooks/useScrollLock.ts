"use client";

import { useEffect } from "react";
import { getLenis } from "@/lib/smooth-scroll";

/** Stops page scrolling while a menu, drawer or lightbox is open. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [locked]);
}
