import Image from "next/image";
import { CanSlot } from "@/components/story/CanSlot";
import { SceneFrame } from "@/components/story/SceneFrame";
import { boxClasses, boxVars } from "@/lib/units";

/**
 * Screen 2 — Figma frame "Energy Drink 002".
 * Two layers: the photo sits under the can, the big text sits on top of it.
 */
export function AboutScene() {
  return (
    <>
      <SceneFrame scene="about">
        <div
          className={`${boxClasses(true)} overflow-hidden rounded-[calc(var(--spacing)*28)] bg-white lg:rounded-[calc(var(--spacing)*40)]`}
          style={boxVars({ x: 20, y: 90, w: 350, h: 380 }, { x: 64, y: 122, w: 884, h: 920 })}
        >
          <Image
            src="/images/athlete.webp"
            alt="Football player dribbling a ball through smoke"
            fill
            sizes="(min-width: 1024px) 46vw, 90vw"
            // Off screen at load: let the flying can and the scripts go first
            fetchPriority="low"
            className="object-cover"
          />
        </div>

        <CanSlot
          name="about"
          rotate={90}
          label={-68.36}
          mobile={{ x: 5, y: 330, w: 380, h: 144.2 }}
          desktop={{ x: 216, y: 288.79, w: 1488, h: 564.41 }}
        />
      </SceneFrame>

      <SceneFrame scene="about" layer="front">
        <h2 className="absolute top-505 left-20 w-350 font-display fs-52 leading-[0.93] tracking-[-0.03em] [word-break:break-word] text-brand lg:top-195 lg:left-1258 lg:w-594 lg:fs-185">
          <span className="block">Since</span>
          <span className="block">2002</span>
          <span className="block">producing</span>
        </h2>
      </SceneFrame>
    </>
  );
}
