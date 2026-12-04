"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";
import { figmaEaseInOut } from "@/lib/easing";
import { isNavigating, scrollToTarget } from "@/lib/smooth-scroll";
import { Can } from "./Can";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Height / width of the standing can (Figma: 896 × 340) */
const CAN_RATIO = 896 / 340;
const SLOTS = ["hero", "about", "shop"] as const;
type SlotName = (typeof SLOTS)[number];

/** Where the can sits for one screen */
type CanState = {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  label: number;
};

/** Each screen change runs from 10% to 90% of its scroll distance */
const MOVE_START = 0.1;
const MOVE_END = 0.9;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * The scroll story: Hero → About → Shop, like the Figma prototype.
 *
 * - The section is 3 screens tall; the stage inside sticks to the screen.
 * - Each screen is a <SceneFrame> layer that slides up as you scroll.
 * - One <Can> flies between the invisible <CanSlot> boxes of each screen,
 *   spinning its label on the way. Like the Figma Smart Animate, the can
 *   itself stays straight: it only moves, scales and turns to its slot.
 * - The can position is computed from the scroll progress on every frame,
 *   from slot sizes that are re-measured on every resize, so it always
 *   matches the current layout.
 * - When scrolling stops between two screens, it eases to the nearest one.
 */
export function CanStory({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current!;
      const stage = stageRef.current!;
      const can = canRef.current!;
      const label = can.querySelector<HTMLElement>("[data-can-label]")!;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const slot = (name: SlotName) =>
        stage.querySelector<HTMLElement>(`[data-can-slot="${name}"]`)!;
      const layers = (name: SlotName) => stage.querySelectorAll(`[data-scene="${name}"]`);

      /** Width of the standing can that fits a slot */
      const canWidthIn = (el: HTMLElement) =>
        Number(el.dataset.rotate) % 180 ? el.offsetHeight : el.offsetWidth;

      // ---- Measuring (on load and after every resize) ----------------------
      let states: CanState[] = [];

      const measure = () => {
        // The can is drawn at its biggest size and only scaled down (sharp images)
        const base = Math.max(...SLOTS.map((n) => canWidthIn(slot(n))));
        gsap.set(can, { width: base });

        states = SLOTS.map((name) => {
          const el = slot(name);
          let x = 0;
          let y = 0;
          // offsetLeft/Top ignore transforms, so moving scenes don't matter
          for (
            let n: HTMLElement | null = el;
            n && n !== stage;
            n = n.offsetParent as HTMLElement
          ) {
            x += n.offsetLeft;
            y += n.offsetTop;
          }
          return {
            x: x + el.offsetWidth / 2 - base / 2,
            y: y + el.offsetHeight / 2 - (base * CAN_RATIO) / 2,
            scale: canWidthIn(el) / base,
            rotation: Number(el.dataset.rotate),
            label: Number(el.dataset.label),
          };
        });
      };

      // ---- Drawing the can for a scroll progress (0 → 1) -------------------
      const setCan = gsap.quickSetter(can, "css");
      // GSAP reads the CSS "before JavaScript" label offset as a fixed pixel
      // `x`. Clear it, or it stays on top of xPercent (and after a resize
      // slides the label off the can).
      gsap.set(label, { x: 0 });
      const setLabel = gsap.quickSetter(label, "xPercent");

      const draw = (progress: number) => {
        if (!states.length) return;
        const steps = SLOTS.length - 1;
        const pos = gsap.utils.clamp(0, steps, progress * steps);
        const i = Math.min(Math.floor(pos), steps - 1);
        const raw = gsap.utils.clamp(0, 1, (pos - i - MOVE_START) / (MOVE_END - MOVE_START));
        const t = figmaEaseInOut(raw);
        const from = states[i];
        const to = states[i + 1];

        setCan({
          x: lerp(from.x, to.x, t),
          y: lerp(from.y, to.y, t),
          scale: lerp(from.scale, to.scale, t),
          rotation: lerp(from.rotation, to.rotation, t),
        });
        setLabel(lerp(from.label, to.label, t));
      };

      // ---- Scene layers (no layout measuring needed: yPercent only) --------
      // SceneFrame starts later screens with an inline translateY(110%):
      // hand that offset to yPercent so GSAP doesn't add it as a fixed `y`.
      gsap.set([...layers("about"), ...layers("shop")], {
        y: 0,
        yPercent: 110,
      });

      const scenes = gsap.timeline({
        defaults: { ease: figmaEaseInOut, duration: MOVE_END - MOVE_START },
      });
      scenes
        .to(layers("hero"), { yPercent: -100 }, MOVE_START)
        .fromTo(layers("about"), { yPercent: 107 }, { yPercent: 0 }, MOVE_START)
        .to(layers("about"), { yPercent: -119 }, 1 + MOVE_START)
        .fromTo(layers("shop"), { yPercent: 97.5 }, { yPercent: 0 }, 1 + MOVE_START)
        .set({}, {}, 2); // total length = 2 (one unit per screen change)

      // ---- Soft snap: rest on the nearest screen when scrolling stops ------
      let snapTimer = 0;
      const snap = () => {
        if (reduceMotion || isNavigating()) return;
        const { start, end } = trigger;
        const y = window.scrollY;
        if (y <= start + 1 || y >= end - 1) return; // outside the story
        const screen = (end - start) / (SLOTS.length - 1);
        const nearest = start + Math.round((y - start) / screen) * screen;
        if (Math.abs(nearest - y) > 2) scrollToTarget(nearest);
      };
      const onScroll = () => {
        window.clearTimeout(snapTimer);
        snapTimer = window.setTimeout(snap, 180);
      };

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        animation: scenes,
        scrub: true, // Lenis already smooths the scroll
        onRefresh: (self) => {
          measure();
          draw(self.progress);
          // A resize can leave the page between two screens: settle it
          onScroll();
        },
        onUpdate: (self) => draw(self.progress),
      });

      measure();
      draw(trigger.progress);
      // GSAP has placed the can: switch off the CSS "before JavaScript"
      // position (globals.css, "Flying can before JavaScript")
      document.documentElement.classList.add("story-ready");

      // Native scroll events also fire for Lenis (it scrolls the window)
      window.addEventListener("scroll", onScroll, { passive: true });

      return () => {
        window.clearTimeout(snapTimer);
        window.removeEventListener("scroll", onScroll);
      };
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} aria-label="NITRO" className="relative h-[300svh]">
      {/* Scroll targets for the navbar (one screen apart) */}
      <span id="home" className="absolute top-0" />
      <span id="about" className="absolute top-[100svh]" />
      <span id="shop" className="absolute top-[200svh]" />

      <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden">
        {children}
        <Can ref={canRef} />
      </div>
    </section>
  );
}
