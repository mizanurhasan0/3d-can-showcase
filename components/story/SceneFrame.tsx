import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Desktop position of the 1920 × 1098 frame: centred, as in Figma */
const CENTERED = "lg:top-[calc(50%-var(--spacing)*549)]";

/*
 * The shop is the tallest screen: from the can (203) down to the "Add to cart"
 * button (1079). On wide, short windows that is more than fits, so it gets its
 * own smaller unit that fits under the navbar, and is lifted just enough to
 * keep 16px free below the button. At the Figma size nothing changes.
 */
const FIT_SHOP = [
  "lg:[--spacing:min(var(--page-width)/1920,(100svh_-_104px)/876,1px)]",
  "lg:top-[min(50%_-_var(--spacing)*549,100%_-_var(--spacing)*1079_-_16px)]",
].join(" ");

type SceneFrameProps = {
  /** Which screen of the story this layer belongs to */
  scene: "hero" | "about" | "shop";
  /** Stacking order: "back" = under the flying can, "front" = above it */
  layer?: "back" | "front";
  children: ReactNode;
};

/**
 * One full-screen layer of the scroll story.
 *
 * Inside it sits the design frame: 390 × 760 on mobile, 1920 × 1098 on
 * desktop (the Figma frame), centered on screen. Children are placed with
 * the exact Figma coordinates (`left-88 top-892` …).
 *
 * Centering uses `left/top: calc()` (no CSS transform) so the can slots
 * inside can be measured with offsetLeft/offsetTop.
 */
export function SceneFrame({ scene, layer = "back", children }: SceneFrameProps) {
  // Later screens wait just below the fold, and their empty top overlaps the
  // Hero. On desktop their boxes let the pointer through; anything clickable
  // inside must turn it back on with `lg:pointer-events-auto`.
  const clickThrough = scene !== "hero" && "lg:pointer-events-none";

  return (
    <div
      data-scene={scene}
      className={cn(
        "absolute inset-0",
        layer === "back" ? "z-10" : "pointer-events-none z-30",
        clickThrough,
      )}
      // Screens after the first start below the fold (GSAP takes over on load)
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
