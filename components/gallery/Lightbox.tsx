"use client";

import Image from "next/image";
import { useEffect, useRef, type MouseEvent, type TouchEvent } from "react";
import type { GalleryItem } from "@/data/gallery";
import { useScrollLock } from "@/hooks/useScrollLock";
import { cn } from "@/lib/cn";

/** Finger travel (px) that counts as a swipe */
const SWIPE = 40;

type LightboxProps = {
  items: GalleryItem[];
  /** Index of the open image, or null when closed */
  index: number | null;
  onIndexChange: (index: number | null) => void;
};

/**
 * Full-screen image viewer (native <dialog>: focus trap and Escape for free).
 * Counter + close on top, the image in the middle with arrows on desktop,
 * caption and thumbnails at the bottom. ←/→ keys and swipes change the image;
 * a click on the empty background closes it.
 */
export function Lightbox({ items, index, onIndexChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const thumbsRef = useRef<HTMLUListElement>(null);
  const item = index === null ? null : items[index];

  useScrollLock(item !== null);
  useEffect(() => {
    const dialog = dialogRef.current!;
    if (item && !dialog.open) dialog.showModal();
    if (!item && dialog.open) dialog.close();
  }, [item]);

  // Keep the current thumbnail in view (the row scrolls on small screens)
  useEffect(() => {
    thumbsRef.current
      ?.querySelector('[aria-current="true"]')
      ?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [index]);

  const close = () => onIndexChange(null);
  const step = (by: number) => {
    if (index !== null) onIndexChange((index + by + items.length) % items.length);
  };
  /** Close only when the click hit the empty space itself, not the image or a button */
  const closeOnBackground = (e: MouseEvent) => e.target === e.currentTarget && close();

  const onTouchStart = (e: TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > SWIPE) step(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={close}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      aria-label={item ? `Gallery: ${item.caption}` : "Gallery"}
      className="m-0 size-full max-h-none max-w-none bg-transparent p-0 text-white backdrop:bg-black/95 backdrop:backdrop-blur-md open:animate-[lightbox_0.4s_cubic-bezier(0.22,1,0.36,1)]"
    >
      {item && index !== null && (
        <div
          onClick={closeOnBackground}
          className="grid h-dvh grid-rows-[auto_minmax(0,1fr)_auto] gap-16 p-20 lg:gap-32 lg:px-88 lg:py-40"
        >
          {/* Top: counter and close */}
          <header className="flex items-center justify-between">
            <p className="font-display fs-24 leading-none text-brand lg:fs-32">
              {pad(index + 1)}
              <span className="text-white/40"> / {pad(items.length)}</span>
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className={cn(roundButton, "size-44 fs-18 lg:size-56 lg:fs-20")}
            >
              ✕
            </button>
          </header>

          {/* Middle: the image, with arrows on desktop */}
          <div className="flex min-h-0 items-center gap-32" onClick={closeOnBackground}>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className={cn(roundButton, sideArrow)}
            >
              ←
            </button>

            <figure
              key={item.id}
              onClick={closeOnBackground}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
              className="animate-swap flex h-full min-w-0 flex-1 items-center justify-center"
            >
              {item.kind === "can" ? (
                <div
                  className="flex aspect-square max-h-full w-full items-center justify-center rounded-[calc(var(--spacing)*24)] bg-tile lg:aspect-auto lg:h-full lg:max-w-1000 lg:rounded-[calc(var(--spacing)*40)]"
                  style={{
                    backgroundImage: `radial-gradient(circle at 50% 60%, ${item.glow}55, transparent 65%)`,
                  }}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="40vw"
                    className="h-4/5 w-auto object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]"
                  />
                </div>
              ) : (
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1024px) 80vw, 100vw"
                  className="h-auto max-h-full w-auto max-w-full rounded-[calc(var(--spacing)*24)] object-contain lg:rounded-[calc(var(--spacing)*40)]"
                />
              )}
            </figure>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className={cn(roundButton, sideArrow)}
            >
              →
            </button>
          </div>

          {/* Bottom: caption and thumbnails */}
          <footer className="flex min-w-0 flex-col items-center gap-16 lg:flex-row lg:items-end lg:justify-between lg:gap-40">
            <h2
              aria-live="polite"
              className="text-center font-display fs-28 leading-[1.1] uppercase lg:max-w-1000 lg:text-left lg:fs-56"
            >
              {item.caption}
            </h2>

            <div className="flex w-full min-w-0 items-center gap-12 lg:w-auto">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous image"
                className={cn(roundButton, "size-44 fs-18 lg:hidden")}
              >
                ←
              </button>
              <ul
                ref={thumbsRef}
                className="flex min-w-0 flex-1 [scrollbar-width:none] gap-8 overflow-x-auto p-2 lg:flex-none lg:gap-12 lg:overflow-visible"
              >
                {items.map((thumb, i) => (
                  <li key={thumb.id} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => onIndexChange(i)}
                      aria-label={`Show image ${i + 1}: ${thumb.caption}`}
                      aria-current={i === index || undefined}
                      className={cn(
                        "relative block size-48 overflow-hidden rounded-[calc(var(--spacing)*10)] bg-tile transition lg:size-80 lg:rounded-[calc(var(--spacing)*16)]",
                        i === index
                          ? "ring-2 ring-brand"
                          : "opacity-40 hover:opacity-100 focus-visible:opacity-100",
                      )}
                    >
                      <Image
                        src={thumb.src}
                        alt=""
                        fill
                        sizes="80px"
                        className={
                          thumb.kind === "photo" ? "object-cover" : "object-contain p-[12%]"
                        }
                      />
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next image"
                className={cn(roundButton, "size-44 fs-18 lg:hidden")}
              >
                →
              </button>
            </div>
          </footer>
        </div>
      )}
    </dialog>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

const roundButton =
  "flex shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/5 text-white transition-colors hover:border-brand hover:bg-brand hover:text-ink";
const sideArrow = "hidden size-72 fs-24 lg:flex";
