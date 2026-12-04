import type { Box } from "@/lib/units";
import { boxClasses, boxVars } from "@/lib/units";

type CanSlotProps = {
  name: "hero" | "about" | "shop";
  /** Box the can covers on screen, in design pixels */
  mobile: Box;
  desktop: Box;
  /** 90 = lying down (lid to the right), 0 = standing */
  rotate: 0 | 90;
  /**
   * How far the label strip is slid, in % of its width.
   * Different values make the can look like it spins between screens.
   */
  label: number;
};

/**
 * An invisible box that marks where the flying can should be on a screen.
 * CanStory measures these boxes and animates the can between them.
 */
export function CanSlot({ name, mobile, desktop, rotate, label }: CanSlotProps) {
  return (
    <div
      aria-hidden
      data-can-slot={name}
      data-rotate={rotate}
      data-label={label}
      className={boxClasses(true)}
      style={boxVars(mobile, desktop)}
    />
  );
}
