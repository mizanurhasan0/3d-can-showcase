import type { CSSProperties } from "react";

/* figma px to css */
export const u = (px: number) => `calc(var(--spacing) * ${px})`;

export type Box = { x: number; y: number; w: number; h: number };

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

export const boxClasses = (hasMobile: boolean) =>
  [
    "absolute",
    hasMobile ? "left-(--mx) top-(--my) w-(--mw) h-(--mh)" : "hidden lg:block",
    "lg:left-(--x) lg:top-(--y) lg:w-(--w) lg:h-(--h)",
  ].join(" ");
