import type { Box } from "@/lib/units";
import { boxClasses, boxVars } from "@/lib/units";

type CanSlotProps = {
  name: "hero" | "about" | "shop";
  mobile: Box;
  desktop: Box;
  rotate: 0 | 90;
  /* label offset in % */
  label: number;
};

/* invisible box, the can flies to it */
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
