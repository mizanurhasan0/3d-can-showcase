"use client";

import gsap from "gsap";
import { useLayoutEffect, useRef, type KeyboardEvent, type TouchEvent } from "react";
import { products } from "@/data/products";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { figmaEaseInOut } from "@/lib/easing";
import { offsetFrom } from "./shelf-layout";
import { ShelfItem } from "./ShelfItem";
import { AddToCart } from "./AddToCart";
import { useFlavour } from "./ShopProvider";

const DURATION = 0.7;
const SWIPE = 40;

type Snapshot = { rect: DOMRect; opacity: number };
type PendingMove = {
  shift: number;
  before: Map<string, Snapshot>;
  oldOffsets: Map<string, number>;
};

/* carousel with FLIP: save old positions, update, animate from old to new */
export function Shelf() {
  const { active, activeIndex, move, shelfMoving, setShelfMoving } = useFlavour();
  const isDesktop = useMediaQuery("(min-width: 64rem)");
  const rowRef = useRef<HTMLDivElement>(null);
  const pending = useRef<PendingMove | null>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const touch = useRef<{ x: number; y: number; dragging: boolean } | null>(null);

  const parts = () => [...rowRef.current!.querySelectorAll<HTMLElement>("[data-flip]")];

  const select = (shift: number) => {
    if (!shift) return;
    const before = new Map<string, Snapshot>();
    for (const el of parts()) {
      before.set(el.dataset.flip!, {
        rect: el.getBoundingClientRect(),
        opacity: Number(getComputedStyle(el).opacity),
      });
    }
    const oldOffsets = new Map(
      products.map((p, i) => [p.id, offsetFrom(i, activeIndex, products.length)]),
    );
    timeline.current?.kill();
    gsap.set(rowRef.current, { x: 0 });
    pending.current = { shift, before, oldOffsets };
    setShelfMoving(true);
    move(shift);
  };

  useLayoutEffect(() => {
    const job = pending.current;
    if (!job) return;
    pending.current = null;

    const els = parts();
    gsap.set(els, { clearProps: "transform,opacity" });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setShelfMoving(false);
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: figmaEaseInOut },
      onComplete: () => {
        gsap.set(els, { clearProps: "transform,opacity" });
        setShelfMoving(false);
      },
    });
    timeline.current = tl;
    const dir = job.shift > 0 ? -1 : 1;

    for (const el of els) {
      const key = el.dataset.flip!;
      const first = job.before.get(key);
      const last = el.getBoundingClientRect();
      const lastOpacity = Number(getComputedStyle(el).opacity);
      if (!first || !last.width || !first.rect.width) continue;

      const moveOnly = el.hasAttribute("data-flip-move-only");
      const from = {
        x: first.rect.left - last.left,
        y: first.rect.top - last.top,
        scaleX: moveOnly ? 1 : first.rect.width / last.width,
        scaleY: moveOnly ? 1 : first.rect.height / last.height,
        opacity: first.opacity,
        transformOrigin: "0 0",
      };
      const to = { x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: lastOpacity };

      // jumped from one end to the other
      const id = key.split(":")[0];
      const index = products.findIndex((p) => p.id === id);
      const newOffset = offsetFrom(index, activeIndex, products.length);
      const wrapped = newOffset !== job.oldOffsets.get(id)! - job.shift;

      if (!wrapped) {
        tl.fromTo(el, from, { ...to, duration: DURATION }, 0);
        continue;
      }

      const travel = Math.max(first.rect.width, last.width) * 1.6;
      tl.fromTo(
        el,
        from,
        { x: from.x + dir * travel, opacity: 0, duration: DURATION / 2, ease: "power2.in" },
        0,
      ).fromTo(
        el,
        { x: -dir * travel, y: 0, scaleX: 1, scaleY: 1, opacity: 0 },
        { ...to, duration: DURATION / 2, ease: "power2.out", immediateRender: false },
        DURATION / 2,
      );
    }
    // only run when flavour changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  // mobile drag
  const onTouchStart = (e: TouchEvent) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, dragging: false };
  };
  const onTouchMove = (e: TouchEvent) => {
    const t = touch.current;
    if (!t) return;
    const dx = e.touches[0].clientX - t.x;
    const dy = e.touches[0].clientY - t.y;
    if (!t.dragging) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return; // vertical swipe = scroll
      t.dragging = true;
      timeline.current?.progress(1);
      setShelfMoving(true);
    }
    gsap.set(rowRef.current, { x: dx * 0.6 });
  };
  const onTouchEnd = (e: TouchEvent) => {
    const t = touch.current;
    touch.current = null;
    if (!t?.dragging) return;
    const dx = e.changedTouches[0].clientX - t.x;
    if (Math.abs(dx) > SWIPE) {
      select(dx < 0 ? 1 : -1);
    } else {
      gsap.to(rowRef.current, {
        x: 0,
        duration: 0.35,
        ease: figmaEaseInOut,
        onComplete: () => setShelfMoving(false),
      });
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") select(1);
    else if (e.key === "ArrowLeft") select(-1);
    else return;
    e.preventDefault();
  };

  return (
    <>
      <div
        ref={rowRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="NITRO flavours"
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        className="absolute inset-0 touch-pan-y lg:[&>button]:pointer-events-auto"
      >
        {products.map((product, index) => (
          <ShelfItem
            key={product.id}
            product={product}
            offset={offsetFrom(index, activeIndex, products.length)}
            moving={shelfMoving}
            isDesktop={isDesktop}
            onSelect={() => select(offsetFrom(index, activeIndex, products.length))}
          />
        ))}
      </div>

      <div className="group/buy absolute top-648 left-0 flex w-390 justify-center lg:pointer-events-auto lg:top-160 lg:left-816 lg:h-919 lg:w-288 lg:items-end">
        <div className="transition-[opacity,translate] duration-300 group-focus-within/buy:translate-y-0 group-focus-within/buy:opacity-100 group-hover/buy:translate-y-0 group-hover/buy:opacity-100 lg:[@media(hover:hover)]:translate-y-8 lg:[@media(hover:hover)]:opacity-0">
          <AddToCart productId={active.id} />
        </div>
      </div>

      <button
        type="button"
        onClick={() => select(-1)}
        aria-label="Previous flavour"
        className={`${arrowClasses} left-30`}
      >
        ←
      </button>
      <button
        type="button"
        onClick={() => select(1)}
        aria-label="Next flavour"
        className={`${arrowClasses} right-30`}
      >
        →
      </button>

      <p aria-live="polite" className="sr-only">
        {active.name} selected
      </p>
    </>
  );
}

const arrowClasses =
  "absolute top-560 flex size-44 items-center justify-center rounded-full border border-white/40 fs-20 text-white transition-colors hover:border-brand hover:text-brand lg:hidden";
