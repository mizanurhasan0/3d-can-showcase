import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const CENTERED = "lg:top-[calc(50%-var(--spacing)*549)]";

/* shop is tall, shrink it on short wide screens */
const FIT_SHOP = [
  "lg:[--spacing:min(var(--page-width)/1920,(100svh_-_104px)/876,1px)]",
  "lg:top-[min(50%_-_var(--spacing)*549,100%_-_var(--spacing)*1079_-_16px)]",
].join(" ");

type SceneFrameProps = {
  scene: "hero" | "about" | "shop";
  layer?: "back" | "front";
  children: ReactNode;
};

/* no transform here, it would break the slot measuring */
export function SceneFrame({ scene, layer = "back", children }: SceneFrameProps) {
  // let clicks pass through on desktop, buttons need pointer-events-auto
  const clickThrough = scene !== "hero" && "lg:pointer-events-none";

  return (
    <div
      data-scene={scene}
      className={cn(
        "absolute inset-0",
        layer === "back" ? "z-10" : "pointer-events-none z-30",
        clickThrough,
      )}
      style={scene === "hero" ? undefined : { transform: "translateY(110%)" }}
    >
      <div
        className={cn(
          "absolute top-[calc(50%-var(--spacing)*380)] left-[calc(50%-var(--spacing)*195)] h-760 w-390 lg:left-[calc(50%-var(--spacing)*960)] lg:h-1098 lg:w-1920",
          scene === "shop" ? FIT_SHOP : CENTERED,
          clickThrough,
        )}
      >
        {children}
      </div>
    </div>
  );
}
