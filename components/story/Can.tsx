"use client";

import Image from "next/image";
import type { Ref } from "react";
import { useFlavour } from "@/components/shop/ShopProvider";

/**
 * The NITRO can, rebuilt from the Figma layers (standing upright):
 *   1. a soft shadow on the right side
 *   2. a silver can with water drops
 *   3. the label, cut to the can shape and blended with "color-burn"
 *
 * The label image holds 3 copies side by side. Sliding it (GSAP `xPercent`
 * on `[data-can-label]`) makes the can look like it spins in 3D.
 *
 * The flavour colour is a "hue" blend layer on the label, like in Figma, so
 * picking another flavour in the shop recolours this can smoothly.
 *
 * All inner sizes use `cqw` (1% of the can width), so the can can be any size.
 */
export function Can({ ref }: { ref?: Ref<HTMLDivElement> }) {
  const { active, shelfMoving } = useFlavour();

  return (
    <div
      ref={ref}
      data-can
      role="img"
      aria-label={`${active.name} energy drink can`}
      className={`[container-type:inline-size] pointer-events-none absolute top-0 left-0 isolate z-20 aspect-[340/896] w-340 transition-opacity will-change-transform ${
        // While the shop shelf slides, its pictures take over; fade back in after
        shelfMoving ? "opacity-0 duration-0" : "opacity-100 duration-300"
      }`}
    >
      {/* Intro drop-in (CSS, so it starts before JavaScript); the scroll
          animation runs on the parent */}
      <div className="animate-can-in absolute inset-0">
        {/* 1. Side shadow (Figma "Ellipse 1": 915 × 88.5, blurred) */}
        <div className="absolute top-[118.09cqw] left-[88.4cqw] h-[26.04cqw] w-[269.12cqw] -translate-x-1/2 -translate-y-1/2 -rotate-90">
          <span className="absolute inset-[-98.57%_-9.54%]">
            <Image src="/images/can/shadow.svg" alt="" fill unoptimized />
          </span>
        </div>

        {/* 2. Silver can body */}
        <Image
          src="/images/can/can-body.webp"
          alt=""
          fill
          priority
          // Already a small WebP (440px). Served as is, so the browser knows
          // its real size and counts the paint for LCP at full size.
          unoptimized
          className="object-cover"
        />

        {/* 3. Label, masked to the can shape. The box starts where the label
            starts (1.73% down); the mask still spans the whole can
            (100% / 98.27% tall, pinned to the bottom). */}
        <div className="absolute inset-x-0 top-[1.73%] bottom-0 overflow-hidden [mask-image:url(/images/can/can-mask.webp)] [mask-size:100%_calc(100%/0.9827)] [mask-position:bottom] [mask-repeat:no-repeat] mix-blend-color-burn">
          <div data-can-label className="absolute inset-y-0 left-0 w-[432%]">
            <Image
              src="/images/can/label.webp"
              alt=""
              fill
              priority
              // Desktop: the About scene shows the can very large. Mobile: the
              // can is small, so a 1920px label is enough (half the bytes)
              sizes="(min-width: 1024px) 100vw, 150vw"
              className="object-cover"
            />
          </div>
          {/* Flavour colour: only over the label (same box), so the silver
              lid above it keeps its colour */}
          <div
            className="absolute inset-0 mix-blend-hue"
            style={{ backgroundColor: active.hue ?? "transparent" }}
          />
        </div>
      </div>
    </div>
  );
}
