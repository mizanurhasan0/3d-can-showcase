import type { CSSProperties } from "react";

/** Figma pixels → CSS length in design units (see `--spacing` in globals.css). */
export const u = (px: number) => `calc(var(--spacing) * ${px})`;

/** A box in design pixels: position + size. */
export type Box = { x: number; y: number; w: number; h: number };

/**
 * Turns a mobile box and a desktop box into CSS variables.
 * Use together with the `boxClasses` below.
 */
export function boxVars(mobile: Box | null, desktop: Box): CSSProperties {
  return {
    ...(mobile && {
      "--mx": u(mobile.x),
      "--my": u(mobile.y),
      "--mw": u(mobile.w),
      "--mh": u(mobile.h),
    }),
    "--x": u(desktop.x),
    "--y": u(desktop.y),
    "--w": u(desktop.w),
    "--h": u(desktop.h),
  } as CSSProperties;
}

/** Absolute box driven by `boxVars` (hidden on mobile when no mobile box). */
export const boxClasses = (hasMobile: boolean) =>
  [
    "absolute",
    hasMobile ? "left-(--mx) top-(--my) w-(--mw) h-(--mh)" : "hidden lg:block",
    "lg:left-(--x) lg:top-(--y) lg:w-(--w) lg:h-(--h)",
  ].join(" ");
