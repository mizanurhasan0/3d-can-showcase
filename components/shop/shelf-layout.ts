import type { Box } from "@/lib/units";

/**
 * Where everything sits for each shelf place (offset from the middle can).
 * Desktop values are the Figma frame "Energy Drink 003" (1920 × 1098);
 * mobile values are our 390 × 760 layout.
 */
export type ShelfPlace = {
  /** The can itself (not the image, which is bigger because of its shadow) */
  can: { desktop: Box; mobile: Box };
  /** Floor shadow ellipse (desktop only; the middle one uses the glow) */
  floor: Box;
  /** Top-left of the name / price block (168 px wide) */
  info: { desktop: { x: number; y: number }; mobile: { x: number; y: number } };
  /** Visible on mobile? (only the middle and its neighbours fit) */
  onMobile: boolean;
};

const SM = { w: 167.66, h: 442 };
const LG = { w: 198, h: 522 };
const MOBILE_SIDE = { w: 99, h: 261 };

export const SHELF_PLACES: Record<number, ShelfPlace> = {
  [-2]: {
    can: { desktop: { x: 120.28, y: 392, ...SM }, mobile: { x: -110, y: 200, ...MOBILE_SIDE } },
    floor: { x: 125, y: 818.62, w: 169, h: 25.51 },
    info: { desktop: { x: 123, y: 880 }, mobile: { x: -150, y: 530 } },
    onMobile: false,
  },
  [-1]: {
    can: { desktop: { x: 467.1, y: 312, ...LG }, mobile: { x: 8, y: 200, ...MOBILE_SIDE } },
    floor: { x: 462, y: 815, w: 217, h: 32.75 },
    info: { desktop: { x: 496, y: 880 }, mobile: { x: -30, y: 530 } },
    onMobile: true,
  },
  0: {
    can: {
      desktop: { x: 831.69, y: 203, w: 256.62, h: 676.55 },
      mobile: { x: 120, y: 110, w: 150, h: 395.5 },
    },
    floor: { x: 828, y: 852, w: 265, h: 40 },
    info: { desktop: { x: 880, y: 915 }, mobile: { x: 111, y: 530 } },
    onMobile: true,
  },
  1: {
    can: { desktop: { x: 1288, y: 312, ...LG }, mobile: { x: 283, y: 200, ...MOBILE_SIDE } },
    floor: { x: 1282, y: 815, w: 217, h: 32.75 },
    info: { desktop: { x: 1303, y: 880 }, mobile: { x: 250, y: 530 } },
    onMobile: true,
  },
  2: {
    can: { desktop: { x: 1634.07, y: 392, ...SM }, mobile: { x: 400, y: 200, ...MOBILE_SIDE } },
    floor: { x: 1633, y: 818.62, w: 169, h: 25.51 },
    info: { desktop: { x: 1634, y: 880 }, mobile: { x: 400, y: 530 } },
    onMobile: false,
  },
};

/**
 * The exported can pictures are bigger than the can because they include
 * the blurred side shadow: +40% width, and they start 16% above the can.
 */
export const canImageBox = ({ x, y, w, h }: Box): Box => ({
  x,
  y: y - h * 0.16,
  w: w * 1.401,
  h: h * 1.3075,
});

/** Shortest offset of product `index` from the middle one (-2 … 2 for 5 products). */
export function offsetFrom(index: number, activeIndex: number, count: number) {
  let offset = (index - activeIndex) % count;
  if (offset > count / 2) offset -= count;
  if (offset < -count / 2) offset += count;
  return offset;
}
