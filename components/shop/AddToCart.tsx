"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { useCart } from "./ShopProvider";

/** How long "Added ✓" shows before the cart opens (ms) */
const OPEN_CART_AFTER = 450;
/** How long the button stays in its "Added ✓" state (ms) */
const ADDED_FOR = 1600;

/**
 * Adds a flavour to the cart: the button turns into "Added ✓" for a moment,
 * then the cart slides in. Its own component, so cart changes only
 * re-render this button, not the shelf.
 */
export function AddToCart({ productId }: { productId: string }) {
  const { addToCart, setCartOpen } = useCart();
  const [added, setAdded] = useState(false);
  const timers = useRef<number[]>([]);

  // Clear pending timers when the button goes away
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const add = () => {
    timers.current.forEach(clearTimeout);
    addToCart(productId);
    setAdded(true);
    timers.current = [
      window.setTimeout(() => setCartOpen(true), OPEN_CART_AFTER),
      window.setTimeout(() => setAdded(false), ADDED_FOR),
    ];
  };

  return (
    <Button
      variant="brand"
      onClick={add}
      className={cn("min-w-170", added && "animate-swap bg-white")}
    >
      {added ? "Added ✓" : "Add to cart"}
    </Button>
  );
}
