import { describe, expect, it } from "vitest";
import { addItem, countItems, parseCart, setItemQuantity, totalPrice } from "@/lib/cart";

describe("cart", () => {
  it("adds a new product, then counts up", () => {
    let cart = addItem([], "green");
    expect(cart).toEqual([{ id: "green", quantity: 1 }]);
    cart = addItem(cart, "green");
    cart = addItem(cart, "red");
    expect(cart).toEqual([
      { id: "green", quantity: 2 },
      { id: "red", quantity: 1 },
    ]);
    expect(countItems(cart)).toBe(3);
  });

  it("sets a quantity and removes the product at 0", () => {
    const cart = [{ id: "green", quantity: 2 }];
    expect(setItemQuantity(cart, "green", 5)).toEqual([{ id: "green", quantity: 5 }]);
    expect(setItemQuantity(cart, "green", 0)).toEqual([]);
  });

  it("adds up the total to the cent", () => {
    // ENG 10.58 × 3 + Red 11
    expect(
      totalPrice([
        { id: "eng", quantity: 3 },
        { id: "red", quantity: 1 },
      ]),
    ).toBe(42.74);
  });

  it("reads a saved cart and drops anything invalid", () => {
    const raw = JSON.stringify([
      { id: "green", quantity: 2 },
      { id: "unknown", quantity: 1 },
      { id: "red", quantity: 0 },
      { id: "sky", quantity: 1.5 },
      "junk",
    ]);
    expect(parseCart(raw)).toEqual([{ id: "green", quantity: 2 }]);
  });

  it("survives broken storage", () => {
    expect(parseCart("{not json")).toEqual([]);
    expect(parseCart('{"id":"green"}')).toEqual([]);
  });
});
