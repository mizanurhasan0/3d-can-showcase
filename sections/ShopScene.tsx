import Image from "next/image";
import { Shelf } from "@/components/shop/Shelf";
import { CanSlot } from "@/components/story/CanSlot";
import { SceneFrame } from "@/components/story/SceneFrame";
import { boxClasses, boxVars } from "@/lib/units";

/** Screen 3 — Figma frame "Energy Drink 003". The middle can is the flying can. */
export function ShopScene() {
  return (
    <SceneFrame scene="shop">
      <h2 className="sr-only">Shop the NITRO range</h2>

      {/* Glowing floor under the middle can (Figma "Ellipse 6") */}
      <div
        className={boxClasses(true)}
        style={boxVars({ x: 117.5, y: 489.5, w: 155, h: 23.4 }, { x: 828, y: 852, w: 265, h: 40 })}
      >
        <span className="absolute inset-[-64.75%_-11.28%_-84.75%_-11.28%]">
          <Image src="/images/shop/glow.svg" alt="" fill unoptimized />
        </span>
      </div>

      <CanSlot
        name="shop"
        rotate={0}
        label={-37.86}
        mobile={{ x: 120, y: 110, w: 150, h: 395.5 }}
        desktop={{ x: 831.69, y: 203, w: 256.62, h: 676.55 }}
      />

      <Shelf />
    </SceneFrame>
  );
}
