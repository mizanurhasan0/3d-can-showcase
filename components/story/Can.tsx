"use client";

import Image from "next/image";
import type { Ref } from "react";
import { useFlavour } from "@/components/shop/ShopProvider";

/* can = shadow + silver body + label. sliding the label makes it look like it spins */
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
      <div className="animate-can-in absolute inset-0">
        <div className="absolute top-[118.09cqw] left-[88.4cqw] h-[26.04cqw] w-[269.12cqw] -translate-x-1/2 -translate-y-1/2 -rotate-90">
          <span className="absolute inset-[-98.57%_-9.54%]">
            <Image src="/images/can/shadow.svg" alt="" fill unoptimized />
          </span>
        </div>

        <Image
          src="/images/can/can-body.webp"
          alt=""
          fill
          priority
          // already small, unoptimized helps LCP
          unoptimized
          className="object-cover"
        />

        {/* label starts 1.73% from top */}
        <div className="absolute inset-x-0 top-[1.73%] bottom-0 overflow-hidden [mask-image:url(/images/can/can-mask.webp)] [mask-size:100%_calc(100%/0.9827)] [mask-position:bottom] [mask-repeat:no-repeat] mix-blend-color-burn">
          <div data-can-label className="absolute inset-y-0 left-0 w-[432%]">
            <Image
              src="/images/can/label.webp"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 100vw, 150vw"
              className="object-cover"
            />
          </div>
          <div
            className="absolute inset-0 mix-blend-hue"
            style={{ backgroundColor: active.hue ?? "transparent" }}
          />
        </div>
      </div>
    </div>
  );
}
