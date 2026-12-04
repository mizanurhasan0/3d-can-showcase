import { getProduct } from "@/data/products";

/**
 * Pure cart helpers (no React, no storage), so they are easy to test.
 * The cart is a list of { product id, quantity }.
 */
export type CartItem = { id: string; quantity: number };

/** Reads a saved cart; drops unknown products, bad quantities and broken JSON. */
export function parseCart(raw: string): CartItem[] {
  try {
    const items: unknown = JSON.parse(raw);
    if (!Array.isArray(items)) return [];
    return items.filter(
      (item): item is CartItem =>
        typeof item?.id === "string" &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        getProduct(item.id) !== undefined,
    );
  } catch {
    return [];
  }
}

/** One more of `id` (adds it when it is not in the cart yet). */
export const addItem = (items: CartItem[], id: string): CartItem[] =>
  items.some((item) => item.id === id)
    ? items.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    : [...items, { id, quantity: 1 }];

/** Sets the quantity of `id`; 0 or less removes it. */
export const setItemQuantity = (items: CartItem[], id: string, quantity: number): CartItem[] =>
  quantity <= 0
    ? items.filter((item) => item.id !== id)
    : items.map((item) => (item.id === id ? { ...item, quantity } : item));

export const countItems = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.quantity, 0);

/** Total price in USD, rounded to cents (avoids 0.1 + 0.2 style errors). */
export const totalPrice = (items: CartItem[]) =>
  Math.round(
    items.reduce((sum, item) => sum + (getProduct(item.id)?.price ?? 0) * item.quantity, 0) * 100,
  ) / 100;
