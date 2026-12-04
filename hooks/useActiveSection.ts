"use client";

import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently in view.
 * A section is "active" once its top passes the middle of the screen.
 */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join(",");

  useEffect(() => {
    const sectionIds = key.split(",");
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.scrollY + window.innerHeight / 2;
      // The section whose top is closest above the line wins
      // (nav order is not page order, so compare positions, not array index)
      let current = sectionIds[0];
      let best = -Infinity;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= line && top > best) {
          best = top;
          current = id;
        }
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [key]);

  return active;
}
