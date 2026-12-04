import { describe, expect, it } from "vitest";
import { canImageBox, offsetFrom, SHELF_PLACES } from "@/components/shop/shelf-layout";

describe("offsetFrom", () => {
  it("puts the active product in the middle", () => {
    expect(offsetFrom(2, 2, 5)).toBe(0);
  });

  it("gives neighbours -1 and 1", () => {
    expect(offsetFrom(1, 2, 5)).toBe(-1);
    expect(offsetFrom(3, 2, 5)).toBe(1);
  });

  it("wraps around the shortest way", () => {
    // Active = first product: the last one sits on its left
    expect(offsetFrom(4, 0, 5)).toBe(-1);
    expect(offsetFrom(3, 0, 5)).toBe(-2);
    // Active = last product: the first one sits on its right
    expect(offsetFrom(0, 4, 5)).toBe(1);
  });

  it("gives every product its own place, for every active product", () => {
    for (let active = 0; active < 5; active++) {
      const offsets = [0, 1, 2, 3, 4].map((i) => offsetFrom(i, active, 5)).sort();
      expect(offsets).toEqual([-1, -2, 0, 1, 2].sort());
      for (const offset of offsets) expect(SHELF_PLACES[offset]).toBeDefined();
    }
  });
});

describe("canImageBox", () => {
  it("grows the can box to the picture with its shadow", () => {
    const box = canImageBox({ x: 100, y: 200, w: 100, h: 300 });
    expect(box.x).toBe(100);
    expect(box.y).toBeCloseTo(200 - 300 * 0.16);
    expect(box.w).toBeCloseTo(140.1);
    expect(box.h).toBeCloseTo(392.25);
  });
});
