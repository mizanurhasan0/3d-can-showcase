import { describe, expect, it } from "vitest";
import { cubicBezier, figmaEaseInOut } from "@/lib/easing";

describe("cubicBezier", () => {
  it("starts at 0 and ends at 1 (and clamps outside 0…1)", () => {
    expect(figmaEaseInOut(0)).toBe(0);
    expect(figmaEaseInOut(1)).toBe(1);
    expect(figmaEaseInOut(-1)).toBe(0);
    expect(figmaEaseInOut(2)).toBe(1);
  });

  it("is symmetric: ease-in-out passes through the middle", () => {
    expect(figmaEaseInOut(0.5)).toBeCloseTo(0.5, 4);
    expect(figmaEaseInOut(0.25) + figmaEaseInOut(0.75)).toBeCloseTo(1, 4);
  });

  it("starts slow and ends slow", () => {
    expect(figmaEaseInOut(0.1)).toBeLessThan(0.1);
    expect(figmaEaseInOut(0.9)).toBeGreaterThan(0.9);
  });

  it("is a straight line for linear control points", () => {
    const linear = cubicBezier(0, 0, 1, 1);
    for (const x of [0.1, 0.33, 0.5, 0.8]) expect(linear(x)).toBeCloseTo(x, 4);
  });

  it("never goes backwards", () => {
    let last = 0;
    for (let x = 0; x <= 1; x += 0.01) {
      const y = figmaEaseInOut(x);
      expect(y).toBeGreaterThanOrEqual(last - 1e-9);
      last = y;
    }
  });
});
